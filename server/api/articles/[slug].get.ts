import type { RecordList } from '#shared/croon.types'
import type { Article } from '#shared/article'

/** One article by its slug, with its author; 404 when none is published with it. */
export default defineEventHandler(async (event) => {
  const { data } = await croonFetch<RecordList<Article>>(event, 'article', {
    'filter[slug]': getRouterParam(event, 'slug') ?? '',
    include: 'author',
    limit: 1,
  })

  if (!data[0]) throw createError({ statusCode: 404, message: 'Article not found' })

  return data[0]
})
