<script setup>
import { t } from '../i18n'

defineProps({
  index: { type: String, default: '' },
  label: { type: [String, Object], required: true },
  title: { type: [String, Object], required: true },
  intro: { type: [String, Object], default: '' },
  wide: { type: Boolean, default: false }
})
</script>

<template>
  <header class="heading">
    <p class="eyebrow">
      <span v-if="index" class="heading__index">{{ index }}</span>
      <span v-if="index" class="heading__sep" aria-hidden="true">|</span>
      <span>{{ t(label) }}</span>
    </p>
    <h2 class="section-title" :class="{ 'section-title--wide': wide }">{{ t(title) }}</h2>
    <p v-if="intro" class="section-intro">{{ t(intro) }}</p>
  </header>
</template>

<style scoped>
.heading {
  max-width: 900px;
}

.heading__index {
  color: var(--c-orange);
  font-variant-numeric: tabular-nums;
}

.heading__sep {
  color: var(--c-line);
  margin-inline: -4px;
}
</style>
