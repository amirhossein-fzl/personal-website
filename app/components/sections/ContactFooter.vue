<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { prefersReducedMotion, useInView } from '@/composables/useInView';

const root = ref<HTMLElement | null>(null);
const { inView } = useInView(root, 0.2);

const year = computed(() => new Date().getFullYear());

/* Magnetic pull, clamped to 8px. Pointer fine only, never reduced motion. */
const magnet = ref<HTMLElement | null>(null);
const magnetOffset = ref({ x: 0, y: 0 });

function onMagnet(event: PointerEvent) {
  if (prefersReducedMotion()) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const el = magnet.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const clamp = (value: number) => Math.max(-8, Math.min(8, value));
  magnetOffset.value = {
    x: clamp((event.clientX - centerX) * 0.18),
    y: clamp((event.clientY - centerY) * 0.18),
  };
}

function scrollToTop() {
  document.getElementById('top')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}

function resetMagnet() {
  magnetOffset.value = { x: 0, y: 0 };
}

onBeforeUnmount(() => {
  magnetOffset.value = { x: 0, y: 0 };
});
</script>

<template>
  <section id="contact" ref="root" class="section-pad scroll-mt-24" :class="{ 'is-inview': inView }">
    <div data-reveal>
      <h2 class="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.04em]">
        <span class="block rtl:font-arad">{{ $t('home.contact.title1') }}</span>
        <span class="block rtl:font-arad rtl:mt-6 ltr:mt-2">{{ $t('home.contact.title2') }}</span>
      </h2>
      <p class="mt-6 max-w-[52ch] text-body-lg text-muted">
        {{ $t('home.contact.lead') }}
      </p>

      <div
        class="mt-10 inline-block p-4 -m-4"
        @pointermove="onMagnet"
        @pointerleave="resetMagnet"
      >
        <span
          ref="magnet"
          class="magnet inline-block will-change-transform"
          :style="{ transform: `translate(${magnetOffset.x}px, ${magnetOffset.y}px)` }"
        >
          <UiButton size="lg" to="https://amirhossein_fzl.t.me" target="_blank" class="shadow-[var(--shadow-card)]">
            {{ $t('contact-me') }}
          </UiButton>
        </span>
      </div>
    </div>

    <footer class="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
      <div class="flex flex-col gap-1">
        <span class="font-display font-bold tracking-tight">{{ $t('home.nav.brand') }}</span>
        <span class="text-caption text-muted">{{ $t('home.footer.rights', { year }) }}</span>
      </div>

      <ul class="flex items-center gap-2">
        <li>
          <a
            href="https://github.com/amirhossein-fzl"
            :aria-label="$t('home.footer.github')"
            class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-[var(--dur-fast)] hover:bg-surface-2"
          >
            <Icon name="ph:github-logo" size="20" mode="svg" />
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/amirhosseinfzl/"
            :aria-label="$t('home.footer.linkedin')"
            class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-[var(--dur-fast)] hover:bg-surface-2"
          >
            <Icon name="ph:linkedin-logo" size="20" mode="svg" />
          </a>
        </li>
        <li>
          <a
            href="mailto:amirhossein95b@gmail.com"
            :aria-label="$t('home.footer.email')"
            class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-[var(--dur-fast)] hover:bg-surface-2"
          >
            <Icon name="ph:envelope" size="20" mode="svg" />
          </a>
        </li>
        <li>
          <UiButton variant="ghost" class="text-primary inline-flex items-center gap-2 text-sm" @click="scrollToTop">
            <Icon name="ph:arrow-up" size="18" mode="svg" />
            {{ $t('home.footer.top') }}
          </UiButton>
        </li>
      </ul>
    </footer>
  </section>
</template>

<style scoped>
.magnet {
  transition: transform var(--dur-fast) var(--ease-out);
}
</style>
