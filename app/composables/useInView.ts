import { onBeforeUnmount, ref } from 'vue';
import type { Ref } from 'vue';
import { useIntersectionObserver } from '@vueuse/core';

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Marks an element as in view the first time it enters the viewport.
 * Pairs with the `[data-reveal]` styles in `assets/css/main.css`:
 * the component root gets `:class="{ 'is-inview': inView }"`.
 * Reduced-motion users and browsers without IntersectionObserver
 * get the final state immediately.
 */
export function useInView<T extends HTMLElement>(
  target: Ref<T | null>,
  threshold = 0.15,
) {
  const inView = ref(false);

  const { stop } = useIntersectionObserver(target, ([entry]) => {
    if (entry?.isIntersecting) {
      inView.value = true;
      stop();
    }
  }, {
    threshold,
    rootMargin: '0px 0px -8% 0px',
  });

  onBeforeUnmount(() => {
    stop();
  });

  return { inView };
}
