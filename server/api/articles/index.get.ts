import type { RecordList } from '#shared/croon.types'
import type { Article } from '#shared/article'

/** The newest articles with their authors; every one without `?limit=`. */
export default defineEventHandler(async (event) => {
  const limit = Number(getQuery(event).limit) || undefined
  const articles: Article[] = []
  // The Content API answers at most 100 records at a time.
  const pageSize = Math.min(limit ?? 100, 100)
  let total = 1

  for (let offset = 0; offset < total && (!limit || articles.length < limit); offset += pageSize) {
    const page = await croonFetch<RecordList<Article>>(event, 'article', {
      sort: '-date',
      include: 'author',
      limit: pageSize,
      offset,
    })

    articles.push(...page.data.filter((article) => article.slug))
    total = page.meta.total
  }

  return limit ? articles.slice(0, limit) : articles
})
