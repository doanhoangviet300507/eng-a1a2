# eng-a1a2 — Web app AI học tiếng Anh cho người mất gốc

Next.js (Vercel) · Supabase (Auth, Postgres, Storage) · Claude API

## Chạy local
```bash
cp .env.example .env.local      # điền khóa DEV
npm install
npm run dev                     # http://localhost:3000 (giao diện "Mở lời", dữ liệu giả)
```

## Đăng lên GitHub Pages
Push vào `main`; workflow `pages` tự build web tĩnh và đăng. Bản này không có API phía server; giao diện chạy bằng dữ liệu giả (`lib/api/mock.ts`, bài mẫu ở `samples/ui/`, schema `schemas/lesson.ts`). Chưa hợp nhất với `lesson.v1`.

## Kiểm tra (giống CI)
```bash
npm run lint && npm run typecheck && npm test && npm run validate:samples && npm run build
bash scripts/test-db.sh         # cần Postgres 16: migration từ DB trống + test RLS
```

## Cấu trúc
| Đường dẫn | Phòng sở hữu |
|---|---|
| `app/`, `components/` | Frontend |
| `lib/lesson-schema.ts`, `schemas/`, `prompts/`, `samples/` | AI/ML (schema dùng chung với FE) |
| `supabase/migrations`, `supabase/seed.sql`, `supabase/tests` | Backend |
| `data/curriculum/` | Product/BA |
| `.github/`, `.gitleaks.toml` | DevOps/Bảo mật |
| `docs/` | Mỗi phòng một file; báo cáo nộp vào `docs/reports/` |

## Quy ước Git
`main` là bản chạy thật (được bảo vệ), `dev` là bản đang làm. Nhánh đặt tên `feature/<MÃ-TASK>-mo-ta`. PR vào `dev` cần CI xanh và 1 review.
