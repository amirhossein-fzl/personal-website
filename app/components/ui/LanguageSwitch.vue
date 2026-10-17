<script setup lang="ts">

const i18n = useI18n();

const changeLang = (toLang: 'fa' | 'en') => {
  i18n.setLocale(toLang);
};
</script>

<template>
  <UiCard class="inline-flex p-1.5 rounded-full gap-2">
    <UiButton size="sm" :variant="i18n.locale.value === 'en' ? 'primary' : 'secondary'" @click="() => changeLang('en')">
      EN</UiButton>
    <UiButton size="sm" :variant="i18n.locale.value === 'fa' ? 'primary' : 'secondary'" @click="() => changeLang('fa')">
      FA</UiButton>
  </UiCard>
</template>
