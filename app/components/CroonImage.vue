<script setup lang="ts">
/** An image of Croon's media library, in the sizes and formats Croon makes of it. */
import type { Asset } from '#shared/croon.types'

// A class set on the component goes to the image, not to `<picture>`.
defineOptions({ inheritAttrs: false })

const { asset, sizes, priority = false } = defineProps<{
  asset: Asset
  /** How wide the image shows, for the browser to pick a size. */
  sizes: string
  priority?: boolean
}>()
</script>

<template>
  <picture>
    <source
      v-for="(srcset, type) in asset.srcset ?? {}"
      :key="type"
      :type="type"
      :srcset="srcset"
      :sizes="sizes"
    />
    <img
      v-bind="$attrs"
      :src="asset.url"
      :alt="asset.alt ?? ''"
      :width="asset.width ?? undefined"
      :height="asset.height ?? undefined"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
    />
  </picture>
</template>
