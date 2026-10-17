<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui';
import { cn } from 'cn'
import type { HTMLAttributes } from 'vue';

const props = withDefaults(defineProps<{
  as?: PrimitiveProps['as'] | 'article',
  class?: HTMLAttributes['class'],
}>(), {
  as: 'div',
  class: '',
});

</script>

<template>
  <Primitive :as="as" :class="cn('relative card-surface overflow-hidden transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)]', props.class)">
    <slot />
  </Primitive>
</template>
