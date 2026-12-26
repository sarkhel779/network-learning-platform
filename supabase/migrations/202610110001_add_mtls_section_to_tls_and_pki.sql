begin;

-- Insert a new "mutual TLS and client certificates" section into the TLS and
-- PKI lessons, right after each lesson's last existing public section. Both
-- lessons' required_item_count (3 knowledge checks each) is unchanged, and no
-- existing item_id is removed, so no completion backfill is needed here —
-- only ordinals shift to make room for the new section.

delete from public.lesson_progress_items
where pathway_id = 'path_security_protocols'
  and lesson_id = 'lesson_tls'
  and content_version = 1;

insert into public.lesson_progress_items (pathway_id, lesson_id, content_version, item_id, ordinal, kind, label, anchor, required) values
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_what_tls_is', 1, 'section', 'What TLS is', 'what-tls-is', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_the_tls_handshake', 2, 'section', 'The TLS handshake', 'the-tls-handshake', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_key_exchange_and_cipher_suites', 3, 'section', 'Key exchange and cipher suites', 'key-exchange-and-cipher-suites', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_certificates_and_server_authentication', 4, 'section', 'Certificates and server authentication', 'certificates-and-server-authentication', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_interactive_interactive_tls_handshake', 5, 'interactive', 'Interactive TLS handshake', 'interactive-tls-handshake', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_tls_record_protocol_and_data_protection', 6, 'section', 'TLS record protocol and data protection', 'tls-record-protocol-and-data-protection', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_mutual_tls_and_client_certificates', 7, 'section', 'Mutual TLS and client certificates', 'mutual-tls-and-client-certificates', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_inspect_tls_evidence', 8, 'section', 'Inspect TLS evidence', 'inspect-tls-evidence', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_guided_tls_handshake_practice', 9, 'section', 'Guided TLS handshake practice', 'guided-tls-handshake-practice', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_section_troubleshoot_tls', 10, 'section', 'Troubleshoot TLS', 'troubleshoot-tls', false),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_check_1', 11, 'knowledge_check', 'Knowledge check 1', 'tls-check-1', true),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_check_2', 12, 'knowledge_check', 'Knowledge check 2', 'tls-check-2', true),
  ('path_security_protocols', 'lesson_tls', 1, 'tls_check_3', 13, 'knowledge_check', 'Knowledge check 3', 'tls-check-3', true);

delete from public.lesson_progress_items
where pathway_id = 'path_security_protocols'
  and lesson_id = 'lesson_pki'
  and content_version = 1;

insert into public.lesson_progress_items (pathway_id, lesson_id, content_version, item_id, ordinal, kind, label, anchor, required) values
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_what_pki_is', 1, 'section', 'What PKI is', 'what-pki-is', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_x509_certificates', 2, 'section', 'X.509 certificates', 'x509-certificates', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_the_chain_of_trust', 3, 'section', 'The chain of trust', 'the-chain-of-trust', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_certificate_validation', 4, 'section', 'Certificate validation', 'certificate-validation', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_interactive_interactive_certificate_chain_validation', 5, 'interactive', 'Interactive certificate chain validation', 'interactive-certificate-chain-validation', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_certificate_revocation', 6, 'section', 'Certificate revocation', 'certificate-revocation', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_client_certificates_and_mutual_tls', 7, 'section', 'Client certificates and mutual TLS', 'client-certificates-and-mutual-tls', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_inspect_pki_evidence', 8, 'section', 'Inspect PKI evidence', 'inspect-pki-evidence', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_guided_chain_of_trust_practice', 9, 'section', 'Guided chain-of-trust practice', 'guided-chain-of-trust-practice', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_section_troubleshoot_pki', 10, 'section', 'Troubleshoot PKI', 'troubleshoot-pki', false),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_check_1', 11, 'knowledge_check', 'Knowledge check 1', 'pki-check-1', true),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_check_2', 12, 'knowledge_check', 'Knowledge check 2', 'pki-check-2', true),
  ('path_security_protocols', 'lesson_pki', 1, 'pki_check_3', 13, 'knowledge_check', 'Knowledge check 3', 'pki-check-3', true);

commit;
