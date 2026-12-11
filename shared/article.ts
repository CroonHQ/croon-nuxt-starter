import type { ArticleRecord, WithIncluded } from './croon.types'

/** An article as the pages read it: with its author as a record. */
export type Article = WithIncluded<ArticleRecord, 'author'>
