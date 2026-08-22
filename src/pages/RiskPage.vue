<script setup>
import { computed } from "vue";
import FieldGroup from "../components/FieldGroup.vue";
import SectionCard from "../components/SectionCard.vue";
import { K42_QUESTIONS, K43_QUESTIONS } from "../data/question-bank.js";
import {
  calculateK43Score,
  calculateRiskSummary,
  ensureRiskRecord
} from "../utils/assessment.js";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();

const selectedSystemId = computed({
  get: () => store.draft.risks.selectedSystemId,
  set: (value) => store.selectRiskSystem(value)
});

const selectedRisk = computed(() => {
  const systemId = store.draft.risks.selectedSystemId;
  if (!systemId) {
    return null;
  }
  return ensureRiskRecord(store.draft, systemId);
});

const k43Result = computed(() =>
  selectedRisk.value ? calculateK43Score(selectedRisk.value.k43Answers) : { score: null, label: "-" }
);

const riskSummary = computed(() =>
  selectedRisk.value
    ? calculateRiskSummary({
        k41Score: Number(selectedRisk.value.k41Score || 0),
        k42Score: Number(selectedRisk.value.k42Score || 0),
        k43Score: Number(k43Result.value.score || 0)
      })
    : { score: null, recommendation: "Pilih sistem untuk mulai menilai risiko." }
);

function persistRisk() {
  if (!store.draft.risks.selectedSystemId) {
    return;
  }
  store.refreshRiskSummary(store.draft.risks.selectedSystemId);
}
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K4</p>
            <h3>Analisis risiko kuantum per sistem</h3>
          </div>
        </div>
      </template>

      <div class="form-grid">
        <FieldGroup label="Pilih sistem">
          <select v-model="selectedSystemId">
            <option value="">Pilih sistem</option>
            <option v-for="system in store.draft.systems" :key="system.id" :value="system.id">
              {{ system.id }} - {{ system.name || "Tanpa nama" }}
            </option>
          </select>
        </FieldGroup>
      </div>
    </SectionCard>

    <SectionCard v-if="selectedRisk">
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Skor inti</p>
            <h3>Masukan skor K4.1 dan K4.2</h3>
          </div>
        </div>
      </template>

      <div class="form-grid">
        <FieldGroup label="Skor K4.1 Kelemahan Kuantum">
          <input
            v-model="selectedRisk.k41Score"
            type="number"
            min="0"
            max="4"
            @input="persistRisk"
          />
        </FieldGroup>
        <FieldGroup label="Skor K4.2 Analisis Dampak">
          <input
            v-model="selectedRisk.k42Score"
            type="number"
            min="0"
            max="4"
            @input="persistRisk"
          />
        </FieldGroup>
      </div>
    </SectionCard>

    <SectionCard v-if="selectedRisk">
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K4.3</p>
            <h3>Upaya migrasi</h3>
          </div>
        </div>
      </template>

      <div class="question-stack">
        <article
          v-for="(question, index) in K43_QUESTIONS"
          :key="question"
          class="question-card"
        >
          <div class="question-card__header">
            <span class="question-number">{{ index + 1 }}</span>
            <strong>{{ question }}</strong>
          </div>
          <div class="form-grid">
            <FieldGroup label="Jawaban">
              <select v-model="selectedRisk.k43Answers[index].answer" @change="persistRisk">
                <option value="">Pilih</option>
                <option value="YA">YA</option>
                <option value="TIDAK">TIDAK</option>
              </select>
            </FieldGroup>
            <FieldGroup label="Catatan">
              <textarea v-model="selectedRisk.k43Answers[index].note" @input="persistRisk" />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>

    <SectionCard v-if="selectedRisk">
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Hasil</p>
            <h3>Ringkasan risiko per sistem</h3>
          </div>
        </div>
      </template>
      <div class="stats-grid">
        <div class="stat-box">
          <span class="stat-box__label">K4.3</span>
          <strong>{{ k43Result.score ?? "-" }}</strong>
          <p class="muted">{{ k43Result.label }}</p>
        </div>
        <div class="stat-box">
          <span class="stat-box__label">Skor Risiko</span>
          <strong>{{ riskSummary.score ?? "-" }}</strong>
        </div>
      </div>
      <p class="lead">{{ riskSummary.recommendation }}</p>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Panduan cepat</p>
            <h3>Pertanyaan K4.2 yang perlu diperhatikan</h3>
          </div>
        </div>
      </template>
      <ul class="clean-list">
        <li v-for="question in K42_QUESTIONS" :key="question">{{ question }}</li>
      </ul>
    </SectionCard>
  </div>
</template>
