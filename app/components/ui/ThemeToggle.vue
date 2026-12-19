<script setup lang="ts">
import { onMounted } from 'vue';
import { Primitive } from 'reka-ui';
import { useThemeStore, type Mode } from '~~/stores/theme';

const theme = useThemeStore();

function apply(m: Mode) {
  const root = document.documentElement;
  const isDark = m === 'dark' || (m === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  theme.setCurrentTheme(isDark ? 'dark' : 'light');
  root.classList.toggle('dark', isDark);
}

function cycle() {
  const order: Mode[] = ['light', 'dark', 'system'];
  const idx = order.indexOf(theme.mode);
  theme.apply_theme(order[(idx + 1) % order.length] ?? 'system');
  apply(theme.mode);
}

onMounted(() => {
  const stored = (localStorage.getItem('theme') as Mode | null) ?? 'system';
  theme.apply_theme(stored);
  apply(stored);
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  mql.addEventListener('change', () => theme.mode === 'system' && apply('system'));
});

const nextLabel = {
  light: 'Switch to dark theme',
  dark: 'Switch to system theme',
  system: 'Switch to light theme',
}[theme.mode];
</script>

<template>
  <Primitive
as="button"
type="button" :aria-label="nextLabel" class="inline-flex items-center justify-center size-11 rounded-full border border-line
           bg-surface text-ink hover:bg-surface-2 transition-colors duration-[var(--dur-fast)] cursor-pointer
           active:scale-[.97]" @click="cycle">
    <Icon v-if="theme.mode === 'light'" name="ph:sun" size="20" mode="svg" />
    <Icon v-else-if="theme.mode === 'dark'" name="ph:moon" size="20" mode="svg" />
    <Icon v-else name="ph:desktop" size="20" mode="svg" />
  </Primitive>
</template>