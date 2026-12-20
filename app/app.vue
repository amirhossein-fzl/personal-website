<script setup lang="ts">
const { locale } = useI18n();

useHead({
  htmlAttrs: {
    lang: computed(() => locale.value),
    dir: computed(() => (locale.value === 'fa' ? 'rtl' : 'ltr')),
  },
  meta: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1, viewport-fit=cover',
    },
  ],
});
</script>

<template>
  <div>
    <NuxtPage />
  </div>
</template>
