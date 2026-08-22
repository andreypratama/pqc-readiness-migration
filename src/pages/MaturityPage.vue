<script setup>
import SectionCard from "../components/SectionCard.vue";
import { K5_DOMAINS, K5_LEVELS } from "../data/question-bank.js";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K5</p>
            <h3>Penilaian model maturitas</h3>
          </div>
        </div>
      </template>

      <div class="question-stack">
        <article v-for="domain in K5_DOMAINS" :key="domain.id" class="question-card">
          <div class="question-card__header">
            <strong>{{ domain.id }}</strong>
          </div>
          <p class="muted">{{ domain.question }}</p>
          <div class="level-grid">
            <label v-for="level in K5_LEVELS" :key="level.value" class="level-card">
              <input
                v-model="store.draft.k5[domain.id].level"
                type="radio"
                :name="domain.id"
                :value="level.value"
                @change="store.persist()"
              />
              <strong>{{ level.value }} - {{ level.title }}</strong>
              <span>{{ level.hint }}</span>
            </label>
          </div>
          <label class="field-group">
            <span class="field-group__label">Bukti dukung</span>
            <textarea
              v-model="store.draft.k5[domain.id].evidence"
              @input="store.persist()"
            />
          </label>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
