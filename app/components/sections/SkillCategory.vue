<script setup lang="ts">
interface Skill {
  icon: string,
  name: string,
}

export interface SkillCategoryProps {
  title: string,
  description: string,
  skills: Skill[],
}

const props = defineProps<SkillCategoryProps>();

</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-[minmax(220px,0.7fr)_2fr] gap-x-5 gap-y-12 py-8 items-center">
    <div>
      <small class="font-mono text-sm text-muted uppercase font-medium">{{ props.skills.length }} {{ $t('home.skills.keywords.tools') }}</small>
      <h3 class="text-2xl font-semibold rtl:font-arad">{{ props.title }}</h3>
      <p class="text-muted text-base mt-2 max-w-80">{{ props.description }}</p>
    </div>
    <div class="flex flex-wrap items-baseline gap-3">
      <UiCard 
        v-for="(skill, i) in props.skills"
        :key="`skill-${i}`"
        class="flex items-center gap-3 py-2 pr-4 pl-2 rounded-xl hover:border hover:border-primary"
      >
          <Icon :name="skill.icon" size="1.7em" mode="svg" />
        <span class="font-medium leading-4">{{ skill.name }}</span>
      </UiCard>
    </div>
  </div>
</template>
