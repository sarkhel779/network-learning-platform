import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("tls attacks and hardening progress migration", () => {
  const read = () => readFileSync(resolve("supabase/migrations/202610100001_add_tls_attacks_and_hardening_progress.sql"), "utf8");
  it("registers one idempotent, ordered version-one manifest", () => {
    const sql = read();
    expect(sql).toMatch(/^begin;/);
    expect(sql.trimEnd()).toMatch(/commit;$/);
    expect(sql).toContain("on conflict (pathway_id, lesson_id, content_version) do update");
    expect(sql).toContain("'lesson_tls_attacks_and_hardening', 1, 3");
    expect(sql.match(/'tls_attacks_and_hardening_[^']+'/g)).toHaveLength(11);
    expect(sql).toContain("'troubleshoot-tls-hardening'");
    expect(sql.match(/'knowledge_check'/g)).toHaveLength(3);
    expect(sql.match(/'path_security_protocols'/g)?.length).toBeGreaterThanOrEqual(12);
  });
});
