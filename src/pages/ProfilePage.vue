<script setup>
import FieldGroup from "../components/FieldGroup.vue";
import SectionCard from "../components/SectionCard.vue";
import { K21_QUESTIONS, SECTORS } from "../data/question-bank.js";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();

function answerOptions(index) {
  if (index === 2) {
    return ["TIDAK ADA", "BEBERAPA", "SEMUA"];
  }
  return ["YA", "TIDAK"];
}
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K2.1</p>
            <h3>Profil organisasi</h3>
          </div>
        </div>
      </template>

      <div class="question-stack">
        <article v-for="(question, index) in K21_QUESTIONS" :key="question" class="question-card">
          <div class="question-card__header">
            <span class="question-number">{{ index + 1 }}</span>
            <strong>{{ question }}</strong>
          </div>
          <div class="form-grid">
            <FieldGroup label="Jawaban">
              <select
                v-model="store.draft.k21[index + 1].answer"
                @change="store.persist()"
              >
                <option value="">Pilih jawaban</option>
                <option v-for="option in answerOptions(index)" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </FieldGroup>
            <FieldGroup label="Bukti dukung atau catatan">
              <textarea
                v-model="store.draft.k21[index + 1].evidence"
                @input="store.persist()"
              />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Hasil awal</p>
            <h3>{{ store.profileResult.label }}</h3>
          </div>
        </div>
      </template>
      <p class="lead">{{ store.profileResult.description }}</p>
    </SectionCard>

    <SectionCard v-if="store.draft.k21[8]?.answer === 'YA'">
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K2.2</p>
            <h3>Organisasi pemasok</h3>
          </div>
          <button class="btn btn--secondary" @click="store.addSupplier()">Tambah pemasok</button>
        </div>
      </template>

      <div class="record-list">
        <article
          v-for="(supplier, supplierIndex) in store.draft.suppliers"
          :key="supplierIndex"
          class="record-card"
        >
          <div class="record-card__head">
            <strong>Organisasi Pemasok {{ supplierIndex + 1 }}</strong>
            <button class="btn btn--ghost" @click="store.removeSupplier(supplierIndex)">
              Hapus
            </button>
          </div>
          <div class="form-grid">
            <FieldGroup label="Nama Organisasi">
              <input v-model="supplier.name" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Sektor">
              <select v-model="supplier.sector" @change="store.persist()">
                <option value="">Pilih sektor</option>
                <option v-for="sector in SECTORS" :key="sector" :value="sector">{{ sector }}</option>
              </select>
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
