import { existsSync } from "node:fs";
import { join } from "node:path";

import { pathways } from "@/features/catalog/catalog.data";

const CONTENT_TIERS = ["public", "account", "pro"] as const;
type ContentTier = (typeof CONTENT_TIERS)[number];

// Lessons retired from the catalog (superseded by a split or rename) whose
// content and registry entry are still kept reachable directly — usually
// because `lesson-aliases.ts` redirects an old URL to a new lesson but the
// retired content is still exercised elsewhere (tests, a future migration).
// These can't be derived from the catalog, since the catalog no longer
// lists them, so they're listed here by hand instead.
const LEGACY_EXTRA_KEYS: readonly `${string}/${string}`[] = [
  "networking-foundations/hubs-bridges-and-switches",
];

const FILE_HEADER = `import "server-only";

import type {
  AuthorizedLessonContent,
  LessonContentKey,
  LessonContentRegistry,
  ViewerAccess,
} from "./lesson-content.types";

export type { LessonContentModule } from "./lesson-content.types";

// GENERATED FILE — do not hand-edit the \`lessonImports\` registry below.
// Run \`npm run generate:lesson-content-registry\` after adding a lesson to
// the catalog or adding/removing one of its .public/.account/.pro.mdx files.
// A content test fails if this file falls out of sync with the catalog and
// the content files actually on disk.

const lessonImports = {
`;

const FILE_FOOTER = `} satisfies LessonContentRegistry;

async function loadFromRegistry(
  registry: LessonContentRegistry,
  key: LessonContentKey,
  access: ViewerAccess,
): Promise<AuthorizedLessonContent> {
  const blocks = registry[key];

  if (!blocks) throw new Error("LESSON_CONTENT_NOT_FOUND");

  return {
    public: blocks.public ? await blocks.public() : undefined,
    account:
      access !== "anonymous" && blocks.account ? await blocks.account() : undefined,
    pro: access === "pro" && blocks.pro ? await blocks.pro() : undefined,
  };
}

export function createAuthorizedLessonContentLoader(registry: LessonContentRegistry) {
  return (key: LessonContentKey, access: ViewerAccess) =>
    loadFromRegistry(registry, key, access);
}

export async function loadAuthorizedLessonContent(
  key: LessonContentKey,
  access: ViewerAccess,
): Promise<AuthorizedLessonContent> {
  return loadFromRegistry(lessonImports, key, access);
}
`;

function tierFileExists(contentRoot: string, pathwaySlug: string, lessonSlug: string, tier: ContentTier): boolean {
  return existsSync(join(contentRoot, pathwaySlug, `${lessonSlug}.${tier}.mdx`));
}

function entrySource(key: string, pathwaySlug: string, lessonSlug: string, loaders: readonly ContentTier[]): string {
  const loaderLines = loaders
    .map((tier) => `    ${tier}: () => import("@/content/${pathwaySlug}/${lessonSlug}.${tier}.mdx"),`)
    .join("\n");

  return `  "${key}": {\n${loaderLines}\n  },`;
}

/**
 * Regenerates the exact source of lesson-content.repository.ts from the
 * catalog (src/features/catalog/catalog.data.ts) and whatever .mdx files
 * actually exist under src/content, so the static import registry never
 * has to be hand-maintained when a lesson is added or changes tiers.
 *
 * A tier is only wired up when the lesson's own catalog `sections` declare
 * at least one section at that access level — a stray .mdx file left over
 * from an earlier draft or a retired tier doesn't get silently re-included
 * just because the file still exists on disk.
 */
export function generateLessonContentRegistrySource(contentRoot: string): string {
  const entries: string[] = [];
  const seenKeys = new Set<string>();

  for (const pathway of pathways) {
    for (const mod of pathway.modules) {
      for (const lesson of mod.lessons) {
        const key = `${pathway.slug}/${lesson.slug}`;
        const declaredTiers = new Set((lesson.sections ?? []).map((section) => section.access));
        const loaders = CONTENT_TIERS.filter(
          (tier) => declaredTiers.has(tier) && tierFileExists(contentRoot, pathway.slug, lesson.slug, tier),
        );

        if (loaders.length === 0) continue;

        seenKeys.add(key);
        entries.push(entrySource(key, pathway.slug, lesson.slug, loaders));
      }
    }
  }

  for (const legacyKey of LEGACY_EXTRA_KEYS) {
    if (seenKeys.has(legacyKey)) continue;
    const [pathwaySlug, lessonSlug] = legacyKey.split("/");
    const loaders = CONTENT_TIERS.filter((tier) => tierFileExists(contentRoot, pathwaySlug, lessonSlug, tier));

    if (loaders.length === 0) continue;
    entries.push(entrySource(legacyKey, pathwaySlug, lessonSlug, loaders));
  }

  return `${FILE_HEADER}${entries.join("\n")}\n${FILE_FOOTER}`;
}
