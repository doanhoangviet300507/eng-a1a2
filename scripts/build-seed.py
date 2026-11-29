"""BE-01/BA-02 (sớm): sinh supabase/seed.sql từ danh mục BA-01 và bài mẫu.
Bài mẫu được nạp ở trạng thái 'draft' — chỉ chuyển 'approved' sau khi BA-04 duyệt tay.
Chạy: python3 scripts/build-seed.py
"""
import csv, json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
cur = root / "data" / "curriculum"

def q(v):
    return "null" if v in (None, "") else "'" + str(v).replace("'", "''") + "'"

lines = ["-- TỰ SINH bởi scripts/build-seed.py — không sửa tay.", "begin;"]

for r in csv.DictReader((cur / "topics.csv").open(encoding="utf-8")):
    lines.append(f"insert into public.topics (id, name_vi, name_en) values ({q(r['id'])}, {q(r['name_vi'])}, {q(r['name_en'])}) on conflict (id) do nothing;")

# Điểm ngữ pháp: nạp theo sort_order để khóa ngoại prerequisite luôn hợp lệ
gps = sorted(csv.DictReader((cur / "grammar_points.csv").open(encoding="utf-8")), key=lambda r: int(r["sort_order"]))
for r in gps:
    lines.append(
        "insert into public.grammar_points (id, level, name_vi, name_en, sort_order, prerequisite, source) values "
        f"({q(r['id'])}, {q(r['level'])}, {q(r['name_vi'])}, {q(r['name_en'])}, {int(r['sort_order'])}, {q(r['prerequisite'])}, {q(r['source'])}) on conflict (id) do nothing;"
    )

for r in csv.DictReader((cur / "vocab_items.csv").open(encoding="utf-8")):
    lines.append(
        "insert into public.vocab_items (id, word, pos, meaning_vi, level, topic_id, source) values "
        f"({q(r['id'])}, {q(r['word'])}, {q(r['pos'])}, {q(r['meaning_vi'])}, {q(r['level'])}, {q(r['topic_id'])}, {q(r['source'])}) on conflict (id) do nothing;"
    )

lesson = json.loads((root / "samples" / "lesson_a1_to_be_intro.json").read_text(encoding="utf-8"))
lines.append(
    "insert into public.lessons (lesson_key, level, topic_id, grammar_point_id, schema_version, content, status, created_by) values "
    f"({q(lesson['lesson_key'])}, {q(lesson['level'])}, {q(lesson['topic_id'])}, {q(lesson['grammar_point_id'])}, "
    f"{q(lesson['schema_version'])}, {q(json.dumps(lesson, ensure_ascii=False))}::jsonb, 'draft', 'human') "
    "on conflict (lesson_key, schema_version) do nothing;"
)
lines.append("commit;")
(root / "supabase" / "seed.sql").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"seed.sql: {len(lines) - 3} câu lệnh insert")
