<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  Primitive,
} from 'reka-ui';

const navLinks = [
  { id: 'home', label: 'home.nav.home' },
  { id: 'skills', label: 'home.nav.skills' },
  { id: 'work', label: 'home.nav.work' },
  { id: 'experience', label: 'home.nav.experience' },
  { id: 'contact', label: 'home.nav.contact' },
] as const;

type SectionId = typeof navLinks[number]['id'];

const root = ref<HTMLElement | null>(null);
const bar = ref<HTMLElement | null>(null);
const isHidden = ref(false);
const navHeight = ref(0);
const activeSection = ref<SectionId>('home');
const menuOpen = ref(false);

let frame = 0;
let lastY = 0;
let observer: ResizeObserver | undefined;

function updateActiveSection() {
  let current: SectionId = 'home';

  for (const { id } of navLinks) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= 120) {
      current = id;
    }
  }

  activeSection.value = current;
}

function navigateToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });

  menuOpen.value = false;
}

function update() {
  frame = 0;
  const y = window.scrollY;
  const delta = y - lastY;
  lastY = y;

  updateActiveSection();

  if (!root.value) return;

  /* Keep the nav visible while it still sits in its resting spot at the top. */
  const navBottom = root.value.getBoundingClientRect().bottom + y;
  if (y <= navBottom) {
    isHidden.value = false;
  } else if (delta > 2) {
    isHidden.value = true;
  } else if (delta < -2) {
    isHidden.value = false;
  }
}

function scheduleUpdate() {
  if (frame) return;

  frame = requestAnimationFrame(update);
}

onMounted(() => {
  if (bar.value) {
    navHeight.value = bar.value.offsetHeight;
    observer = new ResizeObserver(() => {
      navHeight.value = bar.value?.offsetHeight ?? 0;
    });
    observer.observe(bar.value);
  }

  lastY = window.scrollY;
  if (root.value) {
    isHidden.value = root.value.getBoundingClientRect().bottom < 0;
  }
  updateActiveSection();

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  observer?.disconnect();
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <div
    ref="root"
    class="navbar-root container-page mt-3"
    :style="{ minHeight: navHeight ? `calc(${navHeight}px + env(safe-area-inset-top, 0px))` : undefined }"
  >
    <div ref="bar" class="navbar-bar" :class="{ 'is-hidden': isHidden }">
      <div class="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
        <div class="justify-self-start">
          <UiLanguageSwitch />
        </div>

        <UiCard
          as="nav"
          :aria-label="$t('home.nav.menu')"
          class="hidden justify-self-center rounded-full p-2 md:flex md:gap-1"
        >
          <UiButton
            v-for="link in navLinks"
            :key="link.id"
            size="sm"
            :variant="activeSection === link.id ? 'primary' : 'ghost'"
            :aria-current="activeSection === link.id ? 'location' : undefined"
            @click="() => navigateToSection(link.id)"
          >
            {{ $t(link.label) }}
          </UiButton>
        </UiCard>

        <div class="flex items-center gap-2 justify-self-end">
          <UiThemeToggle />

          <DialogRoot v-model:open="menuOpen">
            <DialogTrigger as-child>
              <Primitive
                as="button"
                type="button"
                class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-[var(--dur-fast)] hover:bg-surface-2 active:scale-[.97] md:hidden"
                :aria-label="$t('home.nav.open-menu')"
              >
                <Icon name="ph:list" size="20" mode="svg" />
              </Primitive>
            </DialogTrigger>

            <DialogPortal>
              <DialogOverlay class="menu-overlay fixed inset-0 z-50 bg-bg/60" />

              <DialogContent class="menu-sheet fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1.5rem+env(safe-area-inset-top,0px))]">
                <DialogTitle class="sr-only">
                  {{ $t('home.nav.menu') }}
                </DialogTitle>
                <DialogDescription class="sr-only">
                  {{ $t('home.nav.menu-description') }}
                </DialogDescription>

                <div class="flex items-center justify-between gap-3">
                  <span class="font-display text-body-lg font-bold">{{ $t('home.nav.brand') }}</span>

                  <DialogClose as-child>
                    <Primitive
                      as="button"
                      type="button"
                      class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-[var(--dur-fast)] hover:bg-surface-2 active:scale-[.97]"
                      :aria-label="$t('home.nav.close-menu')"
                    >
                      <Icon name="ph:x" size="20" mode="svg" />
                    </Primitive>
                  </DialogClose>
                </div>

                <nav class="mt-10 flex flex-col gap-3" :aria-label="$t('home.nav.menu')">
                  <UiButton
                    v-for="link in navLinks"
                    :key="link.id"
                    :variant="activeSection === link.id ? 'primary' : 'secondary'"
                    :aria-current="activeSection === link.id ? 'location' : undefined"
                    @click="() => navigateToSection(link.id)"
                  >
                    {{ $t(link.label) }}
                  </UiButton>
                </nav>
              </DialogContent>
            </DialogPortal>
          </DialogRoot>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.navbar-root {
  min-height: calc(50px + env(safe-area-inset-top, 0px));
}

@media (min-width: 52.5rem) {
  .navbar-root {
    min-height: calc(54px + env(safe-area-inset-top, 0px));
  }
}

.navbar-bar {
  position: fixed;
  inset-inline: 0;
  top: calc(0.75rem + env(safe-area-inset-top, 0px));
  z-index: 40;
  padding-inline: 1rem;
  transform: translateY(0);
  opacity: 1;
  transition:
    transform var(--dur-base) var(--ease-out),
    opacity var(--dur-base) var(--ease-out);
  will-change: transform;
}

.navbar-bar.is-hidden {
  transform: translateY(calc(-100% - 0.75rem - env(safe-area-inset-top, 0px)));
  opacity: 0;
  pointer-events: none;
}

@media (min-width: 37.5rem) {
  .navbar-bar {
    padding-inline: 1.5rem;
  }
}

@media (min-width: 52.5rem) {
  .navbar-bar {
    padding-inline: 2rem;
  }
}

@media (min-width: 75rem) {
  .navbar-bar {
    padding-inline: 3rem;
  }
}

.menu-overlay[data-state='open'] {
  animation: navbar-fade-in var(--dur-base) var(--ease-out);
}

.menu-overlay[data-state='closed'] {
  animation: navbar-fade-out var(--dur-base) var(--ease-out);
}

.menu-sheet[data-state='open'] {
  animation: navbar-sheet-in var(--dur-base) var(--ease-out);
}

.menu-sheet[data-state='closed'] {
  animation: navbar-sheet-out var(--dur-base) var(--ease-out);
}

@keyframes navbar-fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes navbar-fade-out {
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
}

@keyframes navbar-sheet-in {
  from {
    transform: translateY(-100%);
  }

  to {
    transform: translateY(0);
  }
}

@keyframes navbar-sheet-out {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-100%);
  }
}
</style>
