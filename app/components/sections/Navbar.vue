<template>
  <div class="container-page mt-3">
    <div class="flex justify-between items-center">
      <UiLanguageSwitch />

      <UiCard as="nav" class="p-2 rounded-full flex gap-2">
        <UiButton variant="primary">Home</UiButton>
        <UiButton variant="ghost">Blog</UiButton>
        <UiButton variant="ghost">Contact me</UiButton>
      </UiCard>

      <UiThemeToggle />
    </div>
  </div>
</template>
