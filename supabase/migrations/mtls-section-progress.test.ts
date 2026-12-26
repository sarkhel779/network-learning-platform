import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("mTLS section progress migration", () => {
  const read = () => readFileSync(resolve("supabase/migrations/202610110001_add_mtls_section_to_tls_and_pki.sql"), "utf8");

  it("replaces the TLS lesson's catalog rows before inserting the new mTLS section", () => {
    const migration = read();
    const tlsDelete = migration.indexOf("lesson_id = 'lesson_tls'");
    const tlsInsert = migration.indexOf("'tls_section_what_tls_is'");
    expect(tlsDelete).toBeGreaterThan(-1);
    expect(tlsInsert).toBeGreaterThan(-1);
    expect(tlsDelete).toBeLessThan(tlsInsert);
    expect(migration).toContain("'tls_section_mutual_tls_and_client_certificates', 7, 'section', 'Mutual TLS and client certificates', 'mutual-tls-and-client-certificates'");
    expect(migration).toContain("'tls_check_1', 11, 'knowledge_check'");
    expect(migration).toContain("'tls_check_3', 13, 'knowledge_check'");
  });

  it("replaces the PKI lesson's catalog rows before inserting the new mTLS section", () => {
    const migration = read();
    const pkiDelete = migration.lastIndexOf("lesson_id = 'lesson_pki'");
    const pkiInsert = migration.indexOf("'pki_section_what_pki_is'");
    expect(pkiDelete).toBeGreaterThan(-1);
    expect(pkiInsert).toBeGreaterThan(-1);
    expect(pkiDelete).toBeLessThan(pkiInsert);
    expect(migration).toContain("'pki_section_client_certificates_and_mutual_tls', 7, 'section', 'Client certificates and mutual TLS', 'client-certificates-and-mutual-tls'");
    expect(migration).toContain("'pki_check_1', 11, 'knowledge_check'");
    expect(migration).toContain("'pki_check_3', 13, 'knowledge_check'");
  });

  it("keeps both lessons' required item counts unchanged at three knowledge checks", () => {
    const migration = read();
    expect(migration.match(/'knowledge_check'/g)).toHaveLength(6);
    expect(migration).not.toMatch(/lesson_progress_manifests/);
  });
});
