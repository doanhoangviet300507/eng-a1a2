#!/usr/bin/env bash
# BE-01 tiêu chí: chạy toàn bộ migration từ database trống không lỗi + test RLS.
# Dùng biến PGHOST/PGUSER/PGPASSWORD/PGPORT có sẵn (CI cấu hình trong ci.yml).
set -euo pipefail
cd "$(dirname "$0")/.."
DB="eng_a1a2_test_$$"
createdb "$DB"
trap 'dropdb --if-exists "$DB"' EXIT
psql_run() { psql -v ON_ERROR_STOP=1 -q -d "$DB" "$@"; }

psql_run -f supabase/tests/00_supabase_shim.sql
for f in supabase/migrations/*.sql; do
  echo "→ migration $f"
  psql_run -f "$f"
done
psql_run -f supabase/seed.sql
echo "→ test RLS"
if out=$(psql_run -f supabase/tests/10_rls_test.sql 2>&1); then
  echo "$out" | grep -E 'PASS' | sed 's/^.*NOTICE:  /  /'
else
  echo "$out" | sed 's/^.*NOTICE:  /  /'; echo "✗ test RLS thất bại"; exit 1
fi
echo "✓ migration + RLS OK"
