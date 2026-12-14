<template>
  <div>
    <SectionsNavbar class="mt-4" />

    <header class="grid min-h-[calc(100dvh-5rem)] grid-cols-1 items-center gap-10 pt-12 md:grid-cols-[7fr_5fr]">
      <div>
        <h1 class="text-display">
          <span class="hero-line"><span>{{ $t('hero.lines.1') }}</span></span>
          <span class="hero-line"><span>{{ $t('hero.lines.2') }}</span></span>
        </h1>

        <p class="mt-6 max-w-[44ch] text-body-lg text-muted">
          {{ $t('hero.introduction') }}
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <UiButton size="lg" to="#">
            {{ $t('contact-me') }}
          </UiButton>
          <UiButton size="lg" variant="secondary" to="#">
            {{ $t('view-work') }}
          </UiButton>
        </div>
      </div>

      <img src="/img/me.webp" class="hero-portrait flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sheet bg-surface-2" alt="An image of Amirhossein Fazli.">
    </header>
  </div>
</template>

<style scoped>
.hero-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
}

.hero-line > span {
  display: block;
  transform: translateY(110%);
  animation: hero-line-up 900ms var(--ease-out) both;
}

.hero-line:nth-child(2) > span {
  animation-delay: 80ms;
}

.hero-portrait {
  clip-path: inset(12% 12% 12% 12% round var(--radius-sheet));
  animation: hero-portrait-open 1100ms 200ms var(--ease-out) both;
}

@keyframes hero-line-up {
  to {
    transform: none;
  }
}

@keyframes hero-portrait-open {
  to {
    clip-path: inset(0 round var(--radius-sheet));
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-line > span {
    animation: none;
    transform: none;
  }

  .hero-portrait {
    animation: none;
    clip-path: inset(0 round var(--radius-sheet));
  }
}
</style>
