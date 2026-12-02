begin;
alter table public.exercise_library
  add column if not exists image_url text not null default '',
  add column if not exists image_start_url text not null default '',
  add column if not exists image_end_url text not null default '',
  add column if not exists series text not null default '',
  add column if not exists reps text not null default '',
  add column if not exists kg text not null default '',
  add column if not exists rest text not null default '';
commit;
