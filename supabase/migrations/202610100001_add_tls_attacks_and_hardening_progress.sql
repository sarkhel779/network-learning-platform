begin;

insert into public.lesson_progress_manifests (pathway_id, lesson_id, content_version, required_item_count) values
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 3)
on conflict (pathway_id, lesson_id, content_version) do update
set required_item_count = excluded.required_item_count;

insert into public.lesson_progress_items (pathway_id, lesson_id, content_version, item_id, ordinal, kind, label, anchor, required) values
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_why_tls_still_fails', 1, 'section', 'Why TLS still fails in practice', 'why-tls-still-fails', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_downgrade_attacks', 2, 'section', 'Downgrade attacks', 'downgrade-attacks', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_implementation_flaws', 3, 'section', 'Implementation flaws', 'implementation-flaws', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_interception_proxies', 4, 'section', 'Interception proxies', 'interception-proxies', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_hardening_a_tls_deployment', 5, 'section', 'Hardening a TLS deployment', 'hardening-a-tls-deployment', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_inspect_hardening_evidence', 6, 'section', 'Inspect hardening evidence', 'inspect-hardening-evidence', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_guided_downgrade_reasoning_practice', 7, 'section', 'Guided downgrade reasoning practice', 'guided-downgrade-reasoning-practice', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_section_troubleshoot_tls_hardening', 8, 'section', 'Troubleshoot TLS hardening', 'troubleshoot-tls-hardening', false),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_check_1', 9, 'knowledge_check', 'Knowledge check 1', 'tls-attacks-and-hardening-check-1', true),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_check_2', 10, 'knowledge_check', 'Knowledge check 2', 'tls-attacks-and-hardening-check-2', true),
  ('path_security_protocols', 'lesson_tls_attacks_and_hardening', 1, 'tls_attacks_and_hardening_check_3', 11, 'knowledge_check', 'Knowledge check 3', 'tls-attacks-and-hardening-check-3', true)
on conflict (pathway_id, lesson_id, content_version, item_id) do update set
  ordinal = excluded.ordinal, kind = excluded.kind, label = excluded.label,
  anchor = excluded.anchor, required = excluded.required;

commit;
