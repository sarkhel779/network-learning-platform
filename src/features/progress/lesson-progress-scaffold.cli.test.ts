import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "vitest";

import { generateLessonProgressScaffold } from "./lesson-progress-scaffold.generator";

const migrationsDir = join(process.cwd(), "supabase/migrations");

function nextMigrationFilename(slug: string, verb: "add" | "add_section_to"): string {
  const today = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  for (let sequence = 1; sequence < 100; sequence += 1) {
    const suffix = String(sequence).padStart(4, "0");
    const name = `${today}${suffix}_${verb}_${slug}_progress.sql`;
    if (!existsSync(join(migrationsDir, name))) return name;
  }
  throw new Error(`Could not find a free migration sequence number for ${today}`);
}

/**
 * Inert by default — this only does anything when PATHWAY_ID and LESSON_ID
 * are set, so it never affects a normal `npm test` / CI run. Invoke it with:
 *
 *   PATHWAY_ID=path_security_protocols LESSON_ID=lesson_foo \
 *     npm run scaffold:lesson-progress
 *
 * It writes a new Supabase migration for the lesson's progress items and
 * prints the progress-manifests.ts definition-array snippet, the
 * dedicated migration test, and the line to add to the mirrored-migration
 * list in progress-manifests.test.ts — all for you to review and paste in;
 * it never edits progress-manifests.ts or progress-manifests.test.ts itself.
 */
describe("lesson progress scaffold CLI", () => {
  it("scaffolds a migration + snippets for PATHWAY_ID/LESSON_ID when set", () => {
    const pathwayId = process.env.PATHWAY_ID;
    const lessonId = process.env.LESSON_ID;
    if (!pathwayId || !lessonId) return;

    const result = generateLessonProgressScaffold(pathwayId, lessonId);
    const slug = lessonId.replace(/^lesson_/, "").replaceAll("_", "-");
    const filename = nextMigrationFilename(slug, result.mode === "new-lesson" ? "add" : "add_section_to");

    mkdirSync(migrationsDir, { recursive: true });
    writeFileSync(join(migrationsDir, filename), `${result.migrationSql}\n`);

    const migrationTestSnippet =
      result.mode === "new-lesson"
        ? [
            `import { readFileSync } from "node:fs";`,
            `import { resolve } from "node:path";`,
            `import { describe, expect, it } from "vitest";`,
            "",
            `describe("${slug} progress migration", () => {`,
            `  const read = () => readFileSync(resolve("supabase/migrations/${filename}"), "utf8");`,
            `  it("registers one idempotent, ordered version-one manifest", () => {`,
            `    const sql = read();`,
            `    expect(sql).toMatch(/^begin;/);`,
            `    expect(sql.trimEnd()).toMatch(/commit;$/);`,
            `    expect(sql).toContain("on conflict (pathway_id, lesson_id, content_version) do update");`,
            `    expect(sql).toContain("'${lessonId}', 1, ${result.requiredItemCount}");`,
            `    expect(sql.match(/'${lessonId.replace(/^lesson_/, "")}_[^']+'/g)).toHaveLength(${result.items.length});`,
            `    expect(sql.match(/'knowledge_check'/g)).toHaveLength(${result.requiredItemCount});`,
            `  });`,
            `});`,
          ].join("\n")
        : "// Section-update mode: mirror supabase/migrations/mtls-section-progress.test.ts's two-indexOf-assertions pattern by hand.";

    console.log(`\n=== Wrote supabase/migrations/${filename} ===\n`);
    if (result.warnings.length) {
      console.log("WARNINGS:");
      for (const warning of result.warnings) console.log(`  - ${warning}`);
      console.log("");
    }
    console.log("Paste into progress-manifests.ts's `definitions` array:\n");
    console.log(`  ${result.definitionSnippet}\n`);
    console.log(`Add to progress-manifests.test.ts's mirrored-migration path list:\n`);
    console.log(`      "supabase/migrations/${filename}",\n`);
    console.log("Dedicated migration test (save as supabase/migrations/<slug>-progress.test.ts):\n");
    console.log(migrationTestSnippet);
    console.log("");
  });
});
