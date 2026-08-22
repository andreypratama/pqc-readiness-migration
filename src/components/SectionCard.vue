<template>
  <section class="card">
    <div v-if="$slots.header" class="card__header">
      <slot name="header" />
    </div>
    <slot />
  </section>
</template>
