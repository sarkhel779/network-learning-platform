import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (name: string) => readFileSync(join(process.cwd(), "src/content/security-protocols", name), "utf8");

describe("TLS attacks and hardening content", () => {
  it("keeps why TLS fails, downgrade attacks, implementation flaws, interception proxies, and hardening public", () => {
    const lesson = read("tls-attacks-and-hardening.public.mdx");
    const headings = [...lesson.matchAll(/<h2 id="([^"]+)">/g)].map((match) => match[1]);
    expect(headings).toEqual([
      "why-tls-still-fails",
      "downgrade-attacks",
      "implementation-flaws",
      "interception-proxies",
      "hardening-a-tls-deployment",
    ]);
    expect(lesson.match(/<LearningObjective>/g)).toHaveLength(1);
    expect(lesson.match(/<SectionContinue\b/g)).toHaveLength(5);
    for (const phrase of ["POODLE", "SSL 3.0", "Heartbleed", "certificate pinning", "HSTS", "SSL-stripping"])
      expect(lesson).toContain(phrase);
  });

  it("protects evidence, guided practice, troubleshooting, checks, and the Pro deep dive", () => {
    const lesson = read("tls-attacks-and-hardening.account.mdx");
    for (const id of ["inspect-hardening-evidence", "guided-downgrade-reasoning-practice", "troubleshoot-tls-hardening", "knowledge-check-summary", "pro-deep-dive"])
      expect(lesson).toContain(`id="${id}"`);
    for (const phrase of ["TLS_ATTACKS_AND_HARDENING_ACCOUNT_SENTINEL", "ssl-enum-ciphers", "Strict-Transport-Security", "-tls1"])
      expect(lesson).toContain(phrase);
    expect(lesson.match(/<KnowledgeCheck\b/g)).toHaveLength(3);
    expect(lesson.match(/<InterviewScenario\b/g)).toHaveLength(2);
    expect(lesson).toContain("<WiresharkCheck");
    expect(lesson).toContain("<PremiumPreview");
  });
});
