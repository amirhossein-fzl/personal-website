<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, useInView } from '@/composables/useInView';

gsap.registerPlugin(ScrollTrigger);

const { locale } = useI18n();

const root = ref<HTMLElement | null>(null);
const line = ref<HTMLElement | null>(null);
const { inView } = useInView(root, 0.1);

interface ExperienceItem {
  rangeKey: string;
  companyKey: string;
  roleKey: string;
  descriptionKey: string;
}

const items: ExperienceItem[] = [
  {
    rangeKey: 'home.experience.items.bit24.range',
    companyKey: 'home.experience.items.bit24.company',
    roleKey: 'home.experience.items.bit24.role',
    descriptionKey: 'home.experience.items.bit24.description',
  },
  {
    rangeKey: 'home.experience.items.military-service.range',
    companyKey: 'home.experience.items.military-service.company',
    roleKey: 'home.experience.items.military-service.role',
    descriptionKey: 'home.experience.items.military-service.description',
  },
];

const activeIndex = ref(0);

/* Active node: the item crossing the middle band of the viewport. */
let observer: IntersectionObserver | undefined;

onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window)) return;
  const nodes = root.value.querySelectorAll<HTMLElement>('[data-experience-item]');
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const index = Number((entry.target as HTMLElement).dataset.index);
        if (!Number.isNaN(index)) activeIndex.value = index;
      }
    }
  }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
  nodes.forEach(node => observer?.observe(node));
});

onBeforeUnmount(() => {
  observer?.disconnect();
});

/* Connector line draws with scroll. */
let ctx: gsap.Context | undefined;
let detachLoad: (() => void) | undefined;

function init() {
  if (!root.value || !line.value || prefersReducedMotion()) return;
  ctx = gsap.context(() => {
    gsap.fromTo(line.value, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      transformOrigin: 'top center',
      scrollTrigger: {
        trigger: root.value,
        start: 'top 65%',
        end: 'bottom 55%',
        scrub: 0.4,
      },
    });
  }, root.value);
}

onMounted(() => {
  init();
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh);
  detachLoad = () => window.removeEventListener('load', refresh);
});

watch(locale, async () => {
  await nextTick();
  ctx?.revert();
  ctx = undefined;
  init();
});

onBeforeUnmount(() => {
  detachLoad?.();
  ctx?.revert();
});
</script>

<template>
  <section id="experience" ref="root" class="section-pad scroll-mt-24" :class="{ 'is-inview': inView }">
    <div class="mb-12 max-w-[62ch]">
      <h2 class="rtl:font-arad">{{ $t('home.experience.title') }}</h2>
      <p class="mt-3 text-muted">
        {{ $t('home.experience.intro') }}
      </p>
      <p class="sr-only">
        {{ $t('home.experience.sampleNote') }}
      </p>
    </div>

    <div class="relative ps-10 sm:ps-14">
      <!-- Track and progress line -->
      <div class="absolute bottom-0 start-[7px] top-0 w-px bg-line" aria-hidden="true" />
      <div
        ref="line"
        class="absolute bottom-0 start-[7px] top-0 w-px origin-top bg-primary"
        aria-hidden="true"
      />

      <ol class="flex flex-col">
        <li
          v-for="(item, index) in items"
          :key="item.roleKey"
          data-experience-item
          :data-index="index"
          data-reveal
          :style="{ transitionDelay: `${index * 100}ms` }"
          class="relative pb-12 last:pb-0"
        >
          <span
            class="absolute top-1.5 -start-10 size-4 rounded-full border-2 bg-surface transition-all duration-[var(--dur-base)] ease-[var(--ease-out)] sm:-start-14"
            :class="activeIndex === index
              ? 'border-highlight bg-highlight shadow-[0_0_0_5px_color-mix(in_srgb,var(--highlight)_35%,transparent)]'
              : 'border-line'"
            aria-hidden="true"
          />
          <p class="font-mono text-small text-muted">
            <span aria-hidden="true">{{ $t(item.rangeKey) }} </span>
          </p>
          <h3 class="mt-2 rtl:font-arad" :aria-current="activeIndex === index ? 'true' : undefined">
            {{ $t(item.roleKey) }}
          </h3>
          <p class="mt-1.5 text-muted text-sm">{{ $t(item.companyKey) }}</p>
          <p class="mt-2 max-w-[58ch] text-muted">
            {{ $t(item.descriptionKey) }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
