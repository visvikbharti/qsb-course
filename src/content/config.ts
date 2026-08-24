import { defineCollection, z } from 'astro:content';

// Session pages. One MDX file per session, s01.mdx … s12.mdx.
// Adding a session is a content edit, not a code edit: this schema plus
// scripts/validate-content.js are the contract.
const sessions = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.number().int().min(0).max(12),
    title: z.string(),
    module: z.string(),
    status: z.enum(['draft', 'ready', 'delivered']),
    date: z.coerce.date().optional(),
    stats_checkpoint: z.string(),
    stats_slug: z.string().optional(), // links to the stats collection entry
    concept_summary: z.string(),
    biologies: z
      .array(z.object({ field: z.string(), example: z.string() }))
      .min(1),
    // Prework: what to read/watch before the session. Alon chapters are
    // required; MIT 8.591J lectures are optional depth. Sessions with no
    // suitable source simply leave this empty.
    prework: z
      .array(
        z.object({
          source: z.string(), // e.g. "Alon 2nd ed." or "MIT 8.591J"
          locator: z.string(), // e.g. "Chapter 2" or a lecture title
          url: z.string().url().optional(),
          minutes: z.number().int().optional(),
          required: z.boolean().default(false),
        }),
      )
      .default([]),
    readings: z
      .array(
        z.object({
          title: z.string(),
          authors: z.string(),
          year: z.number().int(),
          journal: z.string().optional(),
          doi: z.string().optional(),
          url: z.string().url().optional(),
          required: z.boolean().default(false),
          note: z.string().optional(),
        }),
      )
      .default([]),
    verification_exercise: z.string(),
    assignment: z.string().optional(),
    widgets: z.array(z.string()).default([]),
    notebook: z.string().optional(),
    problem_set: z.string().optional(),
    solutions_release: z.coerce.date().optional(),
  }),
});

// Statistics spine. One file per checkpoint; also rendered standalone at /stats.
const stats = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.number().int().min(1).max(12), // session it opens
    title: z.string(),
    summary: z.string(), // one sentence: what you can do after this checkpoint
    minutes: z.number().int().default(20),
  }),
});

// Resources: setup guide, refresher notes, diagnostic, reading list.
const resources = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    order: z.number().int(),
    summary: z.string(),
  }),
});

export const collections = { sessions, stats, resources };
