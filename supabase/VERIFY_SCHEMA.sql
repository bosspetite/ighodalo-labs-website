-- IGHODALO LABS: LIVE PRODUCTION SCHEMA VERIFICATION (READ ONLY)
--
-- Project: ighodalo-labs-production
-- Purpose: capture the exact live state of public.applications and its
-- supporting objects BEFORE the Milestone 2 migration is written or applied.
--
-- SAFETY
--   This file contains SELECT statements only. It reads system catalogs
--   (pg_catalog, information_schema, pg_policies, storage.buckets) and never
--   reads applicant personal data. It contains no CREATE, ALTER, DROP, INSERT,
--   UPDATE, DELETE, TRUNCATE, GRANT or REVOKE. Running it changes nothing.
--
-- HOW TO RUN
--   Supabase Dashboard > SQL Editor > new query. Paste this whole file and run
--   it: QUERY A is the only active statement, so it runs on its own and you get
--   its full result grid. Copy that result out.
--   QUERY B, QUERY C and QUERY D are commented out on purpose, because the SQL
--   Editor shows only the last result grid when several statements run together.
--   To collect them, select the block you want, uncomment it (Ctrl+/ toggles
--   comments on the selection) and run it by itself. Uncommenting adds nothing
--   that writes: all four queries are SELECT only.
--
--   QUERY A: everything about public.applications and its related objects.
--   QUERY B: full text of relevant functions, triggers and views.
--   QUERY C: storage buckets and storage policies.
--   QUERY D: row counts only, no personal data.
--
-- Send the four outputs back before any migration is generated.


-- ===========================================================================
-- QUERY A: table, columns, constraints, indexes, RLS, policies, grants
-- ===========================================================================

with
target as (
  select 'public'::name as nsp, 'applications'::name as rel
),
tbl as (
  select c.oid, c.relname, c.relrowsecurity, c.relforcerowsecurity, c.relkind, c.relacl
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  join target t on t.nsp = n.nspname and t.rel = c.relname
),
findings as (

  -- 1. Does the table exist, and what kind of object is it
  select 1 as sort, 'table' as section, 'public.applications' as object,
    format('exists, relkind=%s, owner=%s', t.relkind, pg_get_userbyid(c.relowner)) as detail
  from tbl t join pg_class c on c.oid = t.oid

  union all
  select 1, 'table', 'public.applications',
    'NOT FOUND in this database'
  where not exists (select 1 from tbl)

  -- 2. Columns: position, type, nullability, default, identity
  union all
  select 2, 'column',
    lpad(a.attnum::text, 3, '0') || ' ' || a.attname,
    format(
      'type=%s | %s | default=%s | identity=%s | generated=%s',
      format_type(a.atttypid, a.atttypmod),
      case when a.attnotnull then 'NOT NULL' else 'nullable' end,
      coalesce(pg_get_expr(ad.adbin, ad.adrelid), 'none'),
      case a.attidentity when 'a' then 'always' when 'd' then 'by default' else 'no' end,
      case a.attgenerated when 's' then 'stored' else 'no' end
    )
  from tbl t
  join pg_attribute a on a.attrelid = t.oid
  left join pg_attrdef ad on ad.adrelid = a.attrelid and ad.adnum = a.attnum
  where a.attnum > 0 and not a.attisdropped

  -- 3. Constraints: primary key, unique, foreign key, check, with validity
  union all
  select 3, 'constraint', con.conname,
    format('%s | %s | validated=%s',
      case con.contype
        when 'p' then 'PRIMARY KEY' when 'u' then 'UNIQUE' when 'f' then 'FOREIGN KEY'
        when 'c' then 'CHECK' when 'x' then 'EXCLUDE' else con.contype::text end,
      pg_get_constraintdef(con.oid),
      con.convalidated)
  from tbl t
  join pg_constraint con on con.conrelid = t.oid

  -- 4. Indexes, including those behind constraints
  union all
  select 4, 'index', i.relname,
    format('%s | unique=%s | primary=%s | valid=%s',
      pg_get_indexdef(x.indexrelid), x.indisunique, x.indisprimary, x.indisvalid)
  from tbl t
  join pg_index x on x.indrelid = t.oid
  join pg_class i on i.oid = x.indexrelid

  -- 5. Triggers defined on the table (user triggers only)
  union all
  select 5, 'trigger', tg.tgname,
    format('%s | enabled=%s',
      pg_get_triggerdef(tg.oid),
      case tg.tgenabled when 'O' then 'origin' when 'D' then 'DISABLED'
        when 'R' then 'replica' when 'A' then 'always' else tg.tgenabled::text end)
  from tbl t
  join pg_trigger tg on tg.tgrelid = t.oid
  where not tg.tgisinternal

  -- 6. Row level security state
  union all
  select 6, 'rls', 'public.applications',
    format('row level security enabled=%s | forced=%s', t.relrowsecurity, t.relforcerowsecurity)
  from tbl t

  union all
  select 6, 'rls', 'public.application_status_events',
    format('row level security enabled=%s | forced=%s', c.relrowsecurity, c.relforcerowsecurity)
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relname = 'application_status_events'

  -- 7. RLS policies on every related public table
  union all
  select 7, 'rls policy', pol.tablename || ' :: ' || pol.policyname,
    format('cmd=%s | permissive=%s | roles=%s | using=%s | with check=%s',
      pol.cmd, pol.permissive, array_to_string(pol.roles, ','),
      coalesce(pol.qual, 'none'), coalesce(pol.with_check, 'none'))
  from pg_policies pol
  where pol.schemaname = 'public'
    and (pol.tablename = 'applications' or pol.tablename like 'application%')

  -- 8. Table level grants, read from the ACL
  union all
  select 8, 'grant (table)',
    n.nspname || '.' || c.relname,
    case
      when c.relacl is null then 'no explicit ACL, owner default privileges only'
      else (
        select string_agg(
          coalesce(acl.grantee::regrole::text, 'PUBLIC') || '=' || acl.privilege_type,
          ', ' order by acl.grantee::regrole::text, acl.privilege_type)
        from aclexplode(c.relacl) acl
      )
    end
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relname in (
      'applications', 'application_status_events',
      'intake_inbox', 'intake_register', 'intake_attention',
      'applications_reference_seq')

  -- 9. Effective privileges for the browser facing roles.
  --    These should all be false on the intake table.
  union all
  select 9, 'grant (effective)',
    r.rolname || ' -> public.applications :: ' || p.priv,
    format('has privilege = %s (expected false)',
      has_table_privilege(r.rolname, 'public.applications', p.priv))
  from pg_roles r
  cross join (values ('SELECT'), ('INSERT'), ('UPDATE'), ('DELETE')) p(priv)
  where r.rolname in ('anon', 'authenticated')
    and exists (select 1 from tbl)

  union all
  select 9, 'grant (effective)',
    r.rolname || ' -> public.applications :: SELECT',
    format('service_role has privilege = %s (expected true)',
      has_table_privilege(r.rolname, 'public.applications', 'SELECT'))
  from pg_roles r
  where r.rolname = 'service_role' and exists (select 1 from tbl)

  -- 10. Column level grants, if any were ever issued
  union all
  select 10, 'grant (column)',
    a.attname,
    (select string_agg(
       coalesce(acl.grantee::regrole::text, 'PUBLIC') || '=' || acl.privilege_type,
       ', ' order by acl.grantee::regrole::text, acl.privilege_type)
     from aclexplode(a.attacl) acl)
  from tbl t
  join pg_attribute a on a.attrelid = t.oid
  where a.attnum > 0 and not a.attisdropped and a.attacl is not null

  -- 11. Schema level usage grants for the API roles
  union all
  select 11, 'grant (schema)', n.nspname,
    format('anon usage=%s | authenticated usage=%s | service_role usage=%s',
      has_schema_privilege('anon', n.nspname, 'USAGE'),
      has_schema_privilege('authenticated', n.nspname, 'USAGE'),
      has_schema_privilege('service_role', n.nspname, 'USAGE'))
  from pg_namespace n
  where n.nspname in ('public', 'storage')

  -- 12. Related tables and views that already exist in public
  union all
  select 12, 'related object', n.nspname || '.' || c.relname,
    format('relkind=%s (%s)', c.relkind,
      case c.relkind
        when 'r' then 'table' when 'v' then 'view' when 'm' then 'materialized view'
        when 'S' then 'sequence' when 'p' then 'partitioned table' else 'other' end)
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and (c.relname like '%application%' or c.relname like '%intake%' or c.relname like '%attachment%')

  -- 13. Functions in public that relate to applications or intake
  union all
  select 13, 'function', p.proname || '(' || pg_get_function_identity_arguments(p.oid) || ')',
    format('returns=%s | lang=%s | security=%s | volatility=%s | search_path=%s | acl=%s',
      pg_get_function_result(p.oid),
      l.lanname,
      case when p.prosecdef then 'DEFINER' else 'INVOKER' end,
      case p.provolatile when 'i' then 'immutable' when 's' then 'stable' else 'volatile' end,
      coalesce(array_to_string(p.proconfig, '; '), 'not set'),
      coalesce((
        select string_agg(coalesce(acl.grantee::regrole::text, 'PUBLIC') || '=' || acl.privilege_type, ', ')
        from aclexplode(p.proacl) acl), 'default (PUBLIC=EXECUTE)'))
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  join pg_language l on l.oid = p.prolang
  where n.nspname = 'public'
    and (p.proname like '%application%' or p.proname like '%intake%'
      or p.proname like '%reference%' or p.proname like '%review%'
      or p.proname like '%updated_at%' or p.proname like '%notification%')

  -- 14. Sequences that exist and their ownership
  union all
  select 14, 'sequence', n.nspname || '.' || c.relname,
    format('last_value visible in pg_sequences, owned column=%s',
      coalesce((
        select dc.relname || '.' || da.attname
        from pg_depend d
        join pg_class dc on dc.oid = d.refobjid
        join pg_attribute da on da.attrelid = d.refobjid and da.attnum = d.refobjsubid
        where d.objid = c.oid and d.deptype = 'a'
        limit 1), 'standalone'))
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where c.relkind = 'S' and n.nspname = 'public'

  -- 15. Extensions present, for context on gen_random_uuid and similar
  union all
  select 15, 'extension', e.extname, 'version ' || e.extversion
  from pg_extension e
)
select section, object, detail
from findings
order by sort, object, detail;


-- ===========================================================================
-- QUERY B: full source of relevant functions, triggers and views
-- Run this on its own. It returns definitions, not data.
-- ===========================================================================

-- select
--   'function' as kind,
--   p.proname as name,
--   pg_get_functiondef(p.oid) as definition
-- from pg_proc p
-- join pg_namespace n on n.oid = p.pronamespace
-- where n.nspname = 'public'
--   and (p.proname like '%application%' or p.proname like '%intake%'
--     or p.proname like '%reference%' or p.proname like '%review%'
--     or p.proname like '%updated_at%' or p.proname like '%notification%')
-- union all
-- select 'trigger', tg.tgname, pg_get_triggerdef(tg.oid)
-- from pg_trigger tg
-- join pg_class c on c.oid = tg.tgrelid
-- join pg_namespace n on n.oid = c.relnamespace
-- where n.nspname = 'public' and not tg.tgisinternal
--   and (c.relname like '%application%' or c.relname like '%intake%')
-- union all
-- select 'view', c.relname,
--   format('security_invoker=%s%s%s',
--     coalesce((select option_value from pg_options_to_table(c.reloptions)
--               where option_name = 'security_invoker'), 'false'),
--     chr(10), pg_get_viewdef(c.oid, true))
-- from pg_class c
-- join pg_namespace n on n.oid = c.relnamespace
-- where n.nspname = 'public' and c.relkind in ('v', 'm')
--   and (c.relname like '%intake%' or c.relname like '%application%'
--     or pg_get_viewdef(c.oid, true) ilike '%applications%')
-- order by kind, name;


-- ===========================================================================
-- QUERY C: Supabase Storage buckets and storage policies
-- Run this on its own.
-- ===========================================================================

-- select
--   1 as sort,
--   'bucket' as section,
--   b.id as object,
--   format('name=%s | public=%s | file_size_limit=%s | allowed_mime_types=%s | owner=%s | created=%s',
--     b.name,
--     b.public,
--     coalesce(b.file_size_limit::text, 'none'),
--     coalesce(array_to_string(b.allowed_mime_types, ', '), 'any'),
--     coalesce(b.owner::text, 'none'),
--     b.created_at) as detail
-- from storage.buckets b
-- union all
-- select 2, 'bucket (target)', 'application-attachments',
--   case when exists (select 1 from storage.buckets where id = 'application-attachments')
--     then 'bucket exists, see the row above for its configuration'
--     else 'bucket DOES NOT EXIST in this project' end
-- union all
-- select 3, 'storage rls', c.relname,
--   format('row level security enabled=%s | forced=%s', c.relrowsecurity, c.relforcerowsecurity)
-- from pg_class c
-- join pg_namespace n on n.oid = c.relnamespace
-- where n.nspname = 'storage' and c.relname in ('objects', 'buckets')
-- union all
-- select 4, 'storage policy', pol.tablename || ' :: ' || pol.policyname,
--   format('cmd=%s | permissive=%s | roles=%s | using=%s | with check=%s',
--     pol.cmd, pol.permissive, array_to_string(pol.roles, ','),
--     coalesce(pol.qual, 'none'), coalesce(pol.with_check, 'none'))
-- from pg_policies pol
-- where pol.schemaname = 'storage'
-- union all
-- select 5, 'storage grant', c.relname,
--   format('anon select=%s | authenticated select=%s | anon insert=%s | authenticated insert=%s',
--     has_table_privilege('anon', 'storage.' || c.relname, 'SELECT'),
--     has_table_privilege('authenticated', 'storage.' || c.relname, 'SELECT'),
--     has_table_privilege('anon', 'storage.' || c.relname, 'INSERT'),
--     has_table_privilege('authenticated', 'storage.' || c.relname, 'INSERT'))
-- from pg_class c
-- join pg_namespace n on n.oid = c.relnamespace
-- where n.nspname = 'storage' and c.relname in ('objects', 'buckets')
-- order by sort, object, detail;


-- ===========================================================================
-- QUERY D: data readiness, counts only, no personal data
-- Run this on its own. Every column used here exists in all schema versions.
-- ===========================================================================

-- select 'rows total' as metric, count(*)::text as value from public.applications
-- union all
-- select 'rows by application_path: ' || coalesce(application_path, 'null'), count(*)::text
--   from public.applications group by application_path
-- union all
-- select 'rows by submission_status: ' || coalesce(submission_status, 'null'), count(*)::text
--   from public.applications group by submission_status
-- union all
-- select 'rows by notification_status: ' || coalesce(notification_status, 'null'), count(*)::text
--   from public.applications group by notification_status
-- union all
-- select 'rows with an attachment', count(*)::text
--   from public.applications where attachment_path is not null
-- union all
-- select 'distinct attachment mime types', count(distinct attachment_mime_type)::text
--   from public.applications where attachment_mime_type is not null
-- union all
-- select 'oldest row created_at', coalesce(min(created_at)::text, 'no rows') from public.applications
-- union all
-- select 'newest row created_at', coalesce(max(created_at)::text, 'no rows') from public.applications
-- union all
-- select 'objects in application-attachments', count(*)::text
--   from storage.objects where bucket_id = 'application-attachments'
-- union all
-- select 'objects in applications-private (legacy)', count(*)::text
--   from storage.objects where bucket_id = 'applications-private';
