<script setup lang="ts">
const { t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const { locales } = useI18n()
const { data: health, error } = await useHealth()

useHead({ title: () => t('home.title') })
</script>

<template>
  <main class="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-6">
    <h1 class="text-4xl font-bold">{{ t('home.title') }}</h1>
    <p class="text-muted">{{ t('home.tagline') }}</p>

    <p v-if="health" data-testid="db-status">
      {{ t('home.dbUp', { version: health.schemaVersion }) }}
    </p>
    <p v-else-if="error" data-testid="db-status" class="text-error">
      {{ t('home.dbDown') }}
    </p>

    <nav :aria-label="t('home.language')" class="flex gap-3">
      <NuxtLink
        v-for="locale in locales"
        :key="locale.code"
        :to="switchLocalePath(locale.code)"
        class="underline"
      >
        {{ locale.name }}
      </NuxtLink>
    </nav>
  </main>
</template>
