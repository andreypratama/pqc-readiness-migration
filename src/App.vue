<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import AppShell from "./components/AppShell.vue";
import { useAssessmentStore } from "./stores/assessment.js";

const route = useRoute();
const store = useAssessmentStore();

const pageTitle = computed(() => route.meta.title || "PQC Central");

onMounted(() => {
  if (!store.loaded) {
    store.load();
  }
});
</script>

<template>
  <AppShell :title="pageTitle">
    <RouterView />
  </AppShell>
</template>
