<script setup lang="ts">

const skills = {
  backEnd: [
    {
      name: 'PHP',
      icon: 'skill-icons:php-light',
    },
    {
      name: 'Laravel',
      icon: 'skill-icons:laravel-light',
    },
    {
      name: 'Nodejs',
      icon: 'skill-icons:nodejs-light',
    },
    {
      name: 'Bun',
      icon: 'skill-icons:bun-light',
    },
    {
      name: 'Golang',
      icon: 'skill-icons:golang',
    },
    {
      name: 'Rust',
      icon: 'skill-icons:rust',
    },
  ],
  fontEnd: [
    {
      name: 'Javascript',
      icon: 'skill-icons:javascript',
    },
    {
      name: 'Typescript',
      icon: 'skill-icons:typescript',
    },
    {
      name: 'Vue',
      icon: 'skill-icons:vuejs-light',
    },
    {
      name: 'Nuxtjs',
      icon: 'skill-icons:nuxtjs-light',
    },
    {
      name: 'React',
      icon: 'skill-icons:react-light',
    },
    {
      name: 'Nextjs',
      icon: 'skill-icons:nextjs-light',
    },
    {
      name: 'Tailwindcss',
      icon: 'skill-icons:tailwindcss-light',
    },
  ],
  database: [
    {
      name: 'Mysql',
      icon: 'skill-icons:mysql-light',
    },
    {
      name: 'Postgresql',
      icon: 'skill-icons:postgresql-light',
    },
    {
      name: 'MongoDB',
      icon: 'skill-icons:mongodb',
    },
    {
      name: 'Redis',
      icon: 'skill-icons:redis-light',
    },
  ],
  infrastructure: [
    {
      name: 'Git',
      icon: 'skill-icons:git',
    },
    {
      name: 'Docker',
      icon: 'skill-icons:docker',
    },
    {
      name: 'Linux',
      icon: 'skill-icons:linux-light',
    },
    {
      name: 'RabbitMQ',
      icon: 'skill-icons:rabbitmq-light',
    },
  ],
};
</script>

<template>
  <section id="skills" class="scroll-mt-24">
    <h2 class="rtl:font-arad">{{ $t('home.skills.title') }}</h2>
    <div class="grid grid-cols-1 gap-0 mt-8">
      <SectionsSkillCategory
        :title="$t('home.skills.backend.title')"
        :description="$t('home.skills.backend.description')" :skills="skills.backEnd" 
      />
      <SectionsSkillCategory
        :title="$t('home.skills.frontend.title')"
        :description="$t('home.skills.frontend.description')" :skills="skills.fontEnd" 
      />
      <SectionsSkillCategory
        :title="$t('home.skills.database.title')"
        :description="$t('home.skills.database.description')" :skills="skills.database" 
      />
      <SectionsSkillCategory
        :title="$t('home.skills.devops-and-infrastructure.title')"
        :description="$t('home.skills.devops-and-infrastructure.description')" :skills="skills.infrastructure" 
      />
    </div>
  </section>
</template>
