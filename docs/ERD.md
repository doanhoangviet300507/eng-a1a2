# ERD — BE-01 (khớp migration 20261130000100)

```mermaid
erDiagram
  topics ||--o{ vocab_items : "topic_id"
  topics ||--o{ lessons : "topic_id"
  grammar_points ||--o{ lessons : "grammar_point_id"
  grammar_points ||--o{ questions : "grammar_point_id"
  grammar_points ||--o| grammar_points : "prerequisite"
  grammar_points ||--o{ user_skill_state : "grammar_point_id"
  lessons ||--o{ user_attempts : "lesson_id"
  lessons ||--o{ ai_calls : "lesson_id"
  lessons ||--o{ feedback : "lesson_id"
  questions ||--o{ user_attempts : "question_id"
  anon_sessions ||--o{ user_attempts : "anon_session_id"
  anon_sessions ||--o{ feedback : "anon_session_id"
  auth_users ||--o{ user_attempts : "user_id"
  auth_users ||--o{ user_skill_state : "user_id"
  auth_users ||--o{ review_schedule : "user_id"
  auth_users ||--o{ feedback : "user_id"

  lessons {
    uuid id PK
    text lesson_key
    text level
    jsonb content "lesson.v1"
    lesson_status status "draft|approved|rejected"
    text reviewed_by "bắt buộc khi approved"
    timestamptz reviewed_at "bắt buộc khi approved"
  }
  user_attempts {
    uuid id PK
    uuid user_id "một trong hai"
    uuid anon_session_id "một trong hai"
    text exercise_kind
    boolean is_correct
  }
  ai_calls {
    uuid id PK
    text model
    text prompt_version
    int input_tokens
    int output_tokens
    numeric est_cost_usd
    text_arr chunk_ids
  }
```

Quy tắc chính: RLS bật trên mọi bảng; anon chỉ đọc giáo trình và bài `approved`; mỗi (topic, level, grammar) có tối đa một bài `approved`.
