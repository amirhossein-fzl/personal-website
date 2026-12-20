<script setup lang="ts">
const { locale } = useI18n();

useHead({
  htmlAttrs: {
    lang: computed(() => locale.value),
    dir: computed(() => (locale.value === 'fa' ? 'rtl' : 'ltr')),
  },
});
</script>

<template>
  <div>
    <NuxtPage />
  </div>
</template>
