<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
  title: () => 'Amirhossein fazli',
  description: () => t('hero.introduction'),
});
</script>

<template>
  <div id="top" class="flow-root">
    <SectionsNavbar />

    <main id="main" class="container-page">
      <SectionsHero />
      <SectionsSkills />
      <SectionsSelectedWork />
      <SectionsExperience />
      <SectionsContactFooter />
    </main>
  </div>
</template>
