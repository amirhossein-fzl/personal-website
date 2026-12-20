<script setup lang="ts">
import { useThemeStore } from '~~/stores/theme';

const theme = useThemeStore();
const isDark = computed(() => theme.currentTheme === 'dark');
const project_preview = computed(() => `/img/bit24-${isDark.value ? 'dark' : 'light'}.webp`);
</script>

<template>
  <section id="work" class="mt-16 scroll-mt-24">
    <h2 class="rtl:font-arad">{{ $t(`home.work.title`) }}</h2>

    <UiCard as="article" class="group w-[85vw] max-w-[480px] shrink-0 snap-start p-3 transition-colors duration-[var(--dur-base)] hover:border-primary sm:w-[420px] lg:w-[min(560px,58vw)] lg:max-w-none mt-8">
      <div class="relative aspect-[16/10] overflow-hidden rounded-media bg-surface-2">
        <img :src="project_preview" alt="Bit24 dark theme preview image.">
      </div>

      <div class="flex flex-col gap-3 px-2 pb-2 pt-4">
        <h3>
          <a href="https://bit24.cash" class="work-title-link text-inherit decoration-primary decoration-2 underline-offset-4 hover:underline rtl:font-arad">
            {{ $t('home.work.bit24.title') }}
          </a>
        </h3>
        <p class="text-muted">
          {{ $t('home.work.bit24.summary') }}
        </p>
        <ul class="mt-1 flex flex-wrap gap-2" aria-label="Stack">
          <li class="rounded-full bg-surface-2 px-3 py-1 text-small text-ink">
            PHP
          </li>
          <li class="rounded-full bg-surface-2 px-3 py-1 text-small text-ink">
            Laravel
          </li>
        </ul>
        <span class="mt-2 inline-flex items-center gap-1 font-medium text-primary">
          {{ $t('home.work.viewProject') }}
          <Icon 
            name="ph:arrow-up-right"
            size="18"
            mode="svg"
            class="transition-transform duration-[var(--dur-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
          />
        </span>
      </div>
    </UiCard>
  </section>
</template>
