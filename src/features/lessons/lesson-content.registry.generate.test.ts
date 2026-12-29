import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { generateLessonContentRegistrySource } from "./lesson-content.registry.generator";

const registryPath = join(process.cwd(), "src/features/lessons/lesson-content.repository.ts");
const contentRoot = join(process.cwd(), "src/content");

describe("lesson-content registry generation", () => {
  it("stays in sync with the catalog and the .mdx files on disk (run `npm run generate:lesson-content-registry` to update)", () => {
    const generated = generateLessonContentRegistrySource(contentRoot);

    if (process.env.WRITE_LESSON_CONTENT_REGISTRY === "1") {
      writeFileSync(registryPath, generated);
      return;
    }

    expect(readFileSync(registryPath, "utf8")).toBe(generated);
  });
});
