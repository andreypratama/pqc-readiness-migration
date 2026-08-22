<script setup>
defineProps({
  label: String,
  hint: String,
  required: Boolean
});
</script>

<template>
  <label class="field-group">
    <span class="field-group__label">
      {{ label }}
      <span v-if="required" class="field-group__required">*</span>
    </span>
    <span v-if="hint" class="field-group__hint">{{ hint }}</span>
    <slot />
  </label>
</template>
