-- BE-01 — Schema khởi tạo GĐ0 (30/11/2026)
-- Chạy được từ database trống. Mọi thay đổi sau này: thêm file migration mới, không sửa file này.

create extension if not exists pgcrypto;

-- ============ Giáo trình (BA-01/BA-02 nạp vào) ============
create table public.topics (
  id          text primary key check (id ~ '^T\d{2}$'),
  name_vi     text not null,
  name_en     text not null,
  created_at  timestamptz not null default now()
);

create table public.grammar_points (
  id            text primary key check (id ~ '^G\d{3}$'),
  level         text not null check (level in ('A1','A2')),
  name_vi       text not null,
  name_en       text not null,
  sort_order    int  not null,
  prerequisite  text references public.grammar_points(id),
  source        text not null,                  -- nguồn / bản quyền (BA-01)
  created_at    timestamptz not null default now()
);

create table public.vocab_items (
  id          text primary key check (id ~ '^V\d{4}$'),
  word        text not null,
  pos         text not null,
  meaning_vi  text not null,
  level       text not null check (level in ('A1','A2')),
  topic_id    text not null references public.topics(id),
  source      text not null,
  created_at  timestamptz not null default now(),
  unique (word, pos)
);

-- ============ Bài học ============
create type public.lesson_status as enum ('draft', 'approved', 'rejected');

create table public.lessons (
  id                uuid primary key default gen_random_uuid(),
  lesson_key        text not null,
  level             text not null check (level in ('A1','A2')),
  topic_id          text not null references public.topics(id),
  grammar_point_id  text not null references public.grammar_points(id),
  schema_version    text not null,
  content           jsonb not null,               -- JSON slide theo lesson.v1
  status            public.lesson_status not null default 'draft',
  reviewed_by       text,
  reviewed_at       timestamptz,
  review_notes      text,
  created_by        text not null default 'ai',  -- 'ai' | 'human'
  created_at        timestamptz not null default now(),
  -- Quy ước dự án: bài "đã duyệt" phải có người ký và ngày ký (BA-04)
  constraint approved_needs_reviewer check (
    status <> 'approved' or (reviewed_by is not null and reviewed_at is not null)
  )
);
create unique index lessons_key_version_uq on public.lessons (lesson_key, schema_version);
-- BE-07: cache theo (chủ đề + trình độ + điểm ngữ pháp) — tối đa một bài đã duyệt cho mỗi khóa
create unique index lessons_one_approved_per_slot
  on public.lessons (topic_id, level, grammar_point_id) where status = 'approved';

create table public.questions (
  id                uuid primary key default gen_random_uuid(),
  grammar_point_id  text not null references public.grammar_points(id),
  level             text not null check (level in ('A1','A2')),
  purpose           text not null check (purpose in ('placement','practice')),
  content           jsonb not null,
  created_at        timestamptz not null default now()
);

-- ============ Phiên ẩn danh (D4 — GĐ0 không đăng nhập; BE-14) ============
create table public.anon_sessions (
  id          uuid primary key default gen_random_uuid(),
  -- mã ngẫu nhiên do server cấp, lưu cookie; không chứa thông tin cá nhân
  created_at  timestamptz not null default now(),
  user_agent_family text                         -- chỉ họ trình duyệt (Chrome/Safari), không lưu chuỗi UA đầy đủ
);

-- ============ Dữ liệu người học ============
create table public.user_attempts (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) on delete cascade,
  anon_session_id uuid references public.anon_sessions(id) on delete cascade,
  lesson_id       uuid references public.lessons(id) on delete set null,
  slide_id        text,
  question_id     uuid references public.questions(id) on delete set null,
  exercise_kind   text not null check (exercise_kind in ('mcq','fill_blank','translate_vi_en')),
  answer          text not null,
  is_correct      boolean not null,
  created_at      timestamptz not null default now(),
  constraint attempt_has_owner check (num_nonnulls(user_id, anon_session_id) = 1)
);
create index user_attempts_user_idx on public.user_attempts (user_id, created_at desc);
create index user_attempts_anon_idx on public.user_attempts (anon_session_id, created_at desc);

create table public.user_skill_state (
  user_id           uuid not null references auth.users(id) on delete cascade,
  grammar_point_id  text not null references public.grammar_points(id),
  mastery           numeric(4,3) not null default 0 check (mastery between 0 and 1),
  updated_at        timestamptz not null default now(),
  primary key (user_id, grammar_point_id)
);

create table public.review_schedule (
  user_id      uuid not null references auth.users(id) on delete cascade,
  item_type    text not null check (item_type in ('grammar','vocab')),
  item_id      text not null,
  fsrs_card    jsonb not null,                   -- trạng thái thẻ ts-fsrs (BE-09)
  due_at       timestamptz not null,
  updated_at   timestamptz not null default now(),
  primary key (user_id, item_type, item_id)
);
create index review_schedule_due_idx on public.review_schedule (user_id, due_at);

-- ============ AI (AI-04) ============
create table public.ai_calls (
  id                  uuid primary key default gen_random_uuid(),
  lesson_id           uuid references public.lessons(id) on delete set null,
  purpose             text not null,             -- 'lesson_generate' | 'grade' | 'ask' ...
  provider            text not null,
  model               text not null,
  prompt_version      text not null,
  input               jsonb not null,
  output              jsonb,
  input_tokens        int,
  output_tokens       int,
  latency_ms          int,
  est_cost_usd        numeric(10,6),
  chunk_ids           text[] not null default '{}',
  validation_passed   boolean,
  attempt_no          int not null default 1,
  error               text,
  created_at          timestamptz not null default now()
);
create index ai_calls_lesson_idx on public.ai_calls (lesson_id);
create index ai_calls_created_idx on public.ai_calls (created_at desc);

-- ============ Feedback (BE-10, FE-10) ============
create table public.feedback (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) on delete set null,
  anon_session_id uuid references public.anon_sessions(id) on delete set null,
  lesson_id       uuid references public.lessons(id) on delete set null,
  slide_id        text,
  kind            text not null check (kind in ('thumb_up','thumb_down','report')),
  reason          text check (char_length(reason) <= 500),
  tag             text check (tag in ('noi_dung','trai_nghiem','de_xuat','gia_ca')),  -- BA-05 gắn sau
  status          text not null default 'moi' check (status in ('moi','dang_xu_ly','da_sua','khong_sua')),
  created_at      timestamptz not null default now()
);
create index feedback_lesson_idx on public.feedback (lesson_id);
