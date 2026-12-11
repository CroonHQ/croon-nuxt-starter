import type { HomeRecord, SingletonResponse } from '#shared/croon.types'

/** The home page's singleton, or null while it has no published record. */
export default defineEventHandler(async (event) => {
  const { data } = await croonFetch<SingletonResponse<HomeRecord>>(event, 'home')

  return data
})
