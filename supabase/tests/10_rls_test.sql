-- Test phân quyền tự động (nền cho BE-04). Mỗi khẳng định sai sẽ raise exception → script trả mã lỗi.
-- Giả lập grant mặc định của Supabase để test đúng điều kiện thật: RLS là lớp chặn duy nhất.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to anon;
revoke all on public.ai_calls, public.anon_sessions from anon;

-- Dữ liệu thử
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@test.local'),
  ('00000000-0000-0000-0000-00000000000b', 'b@test.local');
insert into public.topics values ('T01', 'Giới thiệu bản thân', 'Introducing yourself', now()) on conflict do nothing;
insert into public.grammar_points (id, level, name_vi, name_en, sort_order, source)
  values ('G001', 'A1', 'Động từ to be (khẳng định)', 'to be: am/is/are', 1, 'Tự biên soạn') on conflict do nothing;
insert into public.lessons (lesson_key, level, topic_id, grammar_point_id, schema_version, content, status, reviewed_by, reviewed_at)
  values ('approved_one', 'A1', 'T01', 'G001', '1.0.0', '{}', 'approved', 'BA test', now());
insert into public.lessons (lesson_key, level, topic_id, grammar_point_id, schema_version, content, status)
  values ('draft_one', 'A1', 'T01', 'G001', '1.0.0', '{}', 'draft');
insert into public.user_attempts (user_id, exercise_kind, answer, is_correct)
  values ('00000000-0000-0000-0000-00000000000a', 'mcq', '1', true),
         ('00000000-0000-0000-0000-00000000000b', 'mcq', '0', false);
insert into public.ai_calls (purpose, provider, model, prompt_version, input)
  values ('lesson_generate', 'anthropic', 'test', 'lesson_v1', '{}');

-- 1) Ràng buộc: không thể đặt "approved" khi thiếu người duyệt
do $$ begin
  begin
    insert into public.lessons (lesson_key, level, topic_id, grammar_point_id, schema_version, content, status)
      values ('bad', 'A1', 'T01', 'G001', '1.0.0', '{}', 'approved');
    raise exception 'FAIL 1: bài approved không có người duyệt vẫn được lưu';
  exception when check_violation then raise notice 'PASS 1: approved bắt buộc có reviewed_by + reviewed_at';
  end;
end $$;

-- 2) anon chỉ thấy bài đã duyệt
set role anon;
do $$ declare n int; begin
  select count(*) into n from public.lessons;
  if n <> 1 then raise exception 'FAIL 2: anon thấy % bài (mong đợi 1)', n; end if;
  raise notice 'PASS 2: anon chỉ thấy bài đã duyệt';
end $$;

-- 3) anon không đọc được dữ liệu người học, không ghi được feedback trực tiếp
do $$ declare n int; begin
  select count(*) into n from public.user_attempts;
  if n <> 0 then raise exception 'FAIL 3: anon đọc được % lượt làm bài', n; end if;
  begin
    insert into public.feedback (kind) values ('report');
    raise exception 'FAIL 3b: anon ghi thẳng được vào feedback';
  exception when insufficient_privilege then null;
  end;
  raise notice 'PASS 3: anon không đọc user_attempts, không ghi feedback trực tiếp';
end $$;

-- 4) anon không đụng được ai_calls
do $$ begin
  begin
    perform 1 from public.ai_calls;
    raise exception 'FAIL 4: anon đọc được ai_calls';
  exception when insufficient_privilege then raise notice 'PASS 4: anon bị từ chối ở ai_calls';
  end;
end $$;
reset role;

-- 5) user A không đọc/sửa/ghi hộ dữ liệu user B
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
do $$ declare n int; begin
  select count(*) into n from public.user_attempts;
  if n <> 1 then raise exception 'FAIL 5a: user A thấy % lượt (mong đợi 1)', n; end if;
  update public.user_attempts set is_correct = true where user_id = '00000000-0000-0000-0000-00000000000b';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAIL 5b: user A sửa được dữ liệu của B'; end if;
  begin
    insert into public.user_attempts (user_id, exercise_kind, answer, is_correct)
      values ('00000000-0000-0000-0000-00000000000b', 'mcq', 'x', true);
    raise exception 'FAIL 5c: user A ghi hộ được cho B';
  exception when insufficient_privilege then null;
  end;
  select count(*) into n from public.ai_calls;
  if n <> 0 then raise exception 'FAIL 5d: user thường đọc được ai_calls'; end if;
  raise notice 'PASS 5: user A không đọc/sửa/ghi hộ dữ liệu user B; không thấy ai_calls';
end $$;
reset role;

-- 6) Mỗi (topic, level, grammar) chỉ có một bài đã duyệt (cache BE-07)
do $$ begin
  begin
    insert into public.lessons (lesson_key, level, topic_id, grammar_point_id, schema_version, content, status, reviewed_by, reviewed_at)
      values ('approved_two', 'A1', 'T01', 'G001', '1.0.0', '{}', 'approved', 'BA test', now());
    raise exception 'FAIL 6: hai bài đã duyệt cho cùng một ô';
  exception when unique_violation then raise notice 'PASS 6: một bài đã duyệt cho mỗi (topic, level, grammar)';
  end;
end $$;

-- 7) Lượt làm bài phải có đúng một chủ (user hoặc phiên ẩn danh)
do $$ begin
  begin
    insert into public.user_attempts (exercise_kind, answer, is_correct) values ('mcq', '1', true);
    raise exception 'FAIL 7: lượt làm bài không có chủ vẫn được lưu';
  exception when check_violation then raise notice 'PASS 7: user_attempts bắt buộc có đúng một chủ';
  end;
end $$;
