-- D6 — RLS từ chối mặc định. BE-04 (GĐ1) mở rộng khi có đăng nhập; SEC-02 review.
-- Nguyên tắc: bật RLS trên MỌI bảng public; chỉ mở đúng những gì cần.
-- Ghi dữ liệu ẩn danh ở GĐ0 đi qua API server bằng service_role (bỏ qua RLS) — trình duyệt không ghi thẳng.

alter table public.topics            enable row level security;
alter table public.grammar_points    enable row level security;
alter table public.vocab_items       enable row level security;
alter table public.lessons           enable row level security;
alter table public.questions         enable row level security;
alter table public.anon_sessions     enable row level security;
alter table public.user_attempts     enable row level security;
alter table public.user_skill_state  enable row level security;
alter table public.review_schedule   enable row level security;
alter table public.ai_calls          enable row level security;
alter table public.feedback          enable row level security;

-- Danh mục giáo trình: ai cũng đọc được, không ai ghi qua API công khai
create policy topics_read          on public.topics          for select to anon, authenticated using (true);
create policy grammar_points_read  on public.grammar_points  for select to anon, authenticated using (true);
create policy vocab_items_read     on public.vocab_items     for select to anon, authenticated using (true);

-- Bài học: người dùng chỉ thấy bài đã duyệt
create policy lessons_read_approved on public.lessons
  for select to anon, authenticated using (status = 'approved');

-- Dữ liệu cá nhân: chỉ chủ sở hữu (khi đã đăng nhập — GĐ1)
create policy attempts_own_select on public.user_attempts
  for select to authenticated using (user_id = auth.uid());
create policy attempts_own_insert on public.user_attempts
  for insert to authenticated with check (user_id = auth.uid() and anon_session_id is null);

create policy skill_own_select on public.user_skill_state
  for select to authenticated using (user_id = auth.uid());

create policy review_own_select on public.review_schedule
  for select to authenticated using (user_id = auth.uid());

-- questions, anon_sessions, ai_calls, feedback: không có policy → anon/authenticated bị từ chối hoàn toàn.

-- Không cấp quyền thừa cho anon trên bảng nhạy cảm (phòng khi RLS bị tắt nhầm)
revoke all on public.ai_calls, public.anon_sessions from anon;
