<script setup lang="ts">
import { navigateToElement } from '~~/utils/navigate';

const { locale } = useI18n();
</script>

<template>
  <header id="home" class="grid min-h-[100dvh] grid-cols-1 items-center gap-10 pb-16 pt-36 [container-type:inline-size] md:grid-cols-[7fr_5fr]">
    <div class="">
      <h1 class="hero-title text-display rtl:font-arad font-black leading-16">
        <div class="flex flex-col gap-1">
          <UiSplitText 
            :text="$t('hero.lines.1')"
            :effect="locale == 'en' ? 'wave' : 'pop'"
            :split-type="locale == 'en' ? 'chars' : 'words'"
            :delay="20"
            :duration="locale == 'en' ? 0.25 : 0.6"
            stagger-from="start"
            trigger="load"
            hover-effect="lift"
            :threshold="0"
            text-align="start"
          />

          <UiSplitText 
            :text="$t('hero.lines.2')"
            :effect="locale == 'en' ? 'wave' : 'pop'"
            :split-type="locale == 'en' ? 'chars' : 'words'"
            :delay="50"
            :duration="locale == 'en' ? 0.25 : 0.6"
            stagger-from="start"
            trigger="load"
            hover-effect="lift"
            :threshold="0"
            text-align="start"
          />
        </div>
      </h1>

      <UiSplitText
        :text="$t('hero.introduction')"
        class-name="mt-6 max-w-[44ch] text-body-lg text-muted"
        effect="wave"
        :duration="0.9"
        trigger="load"
        split-type="lines"
        text-align="start"
        tag="p"
      />

      <div class="mt-8 flex flex-wrap gap-3 fade-in-up-anime">
        <UiButton size="lg" @click="() => navigateToElement('contact')">
          {{ $t('contact-me') }}
        </UiButton>
        <UiButton size="lg" variant="secondary" @click="() => navigateToElement('work')">
          {{ $t('view-work') }}
        </UiButton>
      </div>
    </div>

    <UiMagnet
      :tilt="5"
      :magnet-strength="10"
    >
      <div class="hero-image relative aspect-[4/5] overflow-hidden rounded-sheet bg-surface-2">
        <img
          src="/img/me.webp"
          :alt="$t('hero.hero-image-alt')"
          width="1600"
          height="2000"
          fetchpriority="high"
          class="h-full w-full object-cover"
        >

        <div class="pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>
    </UiMagnet>
  </header>
</template>

<style scoped>
@media (min-width: 840px) {
  .hero-title {
    font-size: clamp(3rem, 4.9cqw, 5.5rem);
    white-space: nowrap;
  }
}

.hero-image {
  clip-path: inset(12% 12% 12% 12% round var(--radius-sheet));
  animation: hero-portrait-open 1100ms 200ms var(--ease-out) both;
}

.fade-in-up-anime {
  animation: fadeInUp 0.9s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    -webkit-transform: translate3d(0, 100%, 0);
    transform: translate3d(0, 100%, 0);
  }

  to {
    opacity: 1;
    -webkit-transform: translate3d(0, 0, 0);
    transform: translate3d(0, 0, 0);
  }
}

@keyframes hero-portrait-open {
  to {
    clip-path: inset(0 round var(--radius-sheet));
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-image {
    animation: none;
    clip-path: inset(0 round var(--radius-sheet));
  }
}
</style>
