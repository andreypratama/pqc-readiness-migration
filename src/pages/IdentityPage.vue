<script setup>
import FieldGroup from "../components/FieldGroup.vue";
import SectionCard from "../components/SectionCard.vue";
import { SECTORS } from "../data/question-bank.js";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K1</p>
            <h3>Identitas responden dan organisasi</h3>
          </div>
        </div>
      </template>

      <div class="form-grid">
        <FieldGroup label="Tanggal Pengisian" required>
          <input v-model="store.draft.k1.date" type="date" @change="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Nama Organisasi" required>
          <input v-model="store.draft.k1.organizationName" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Sektor" required>
          <select v-model="store.draft.k1.sector" @change="store.persist()">
            <option value="">Pilih sektor</option>
            <option v-for="sector in SECTORS" :key="sector" :value="sector">{{ sector }}</option>
          </select>
        </FieldGroup>
        <FieldGroup label="IIV" required>
          <select v-model="store.draft.k1.iiv" @change="store.persist()">
            <option value="">Pilih</option>
            <option value="YA">YA</option>
            <option value="TIDAK">TIDAK</option>
          </select>
        </FieldGroup>
        <FieldGroup label="No. Telepon">
          <input v-model="store.draft.k1.phone" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Email Organisasi">
          <input v-model="store.draft.k1.email" type="email" @input="store.persist()" />
        </FieldGroup>
      </div>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Responden</p>
            <h3>Daftar pihak yang mengisi asesmen</h3>
          </div>
          <button class="btn btn--secondary" @click="store.addRespondent()">Tambah responden</button>
        </div>
      </template>

      <div class="record-list">
        <article
          v-for="(respondent, index) in store.draft.k1.respondents"
          :key="index"
          class="record-card"
        >
          <div class="record-card__head">
            <strong>Responden {{ index + 1 }}</strong>
            <button class="btn btn--ghost" @click="store.removeRespondent(index)">Hapus</button>
          </div>
          <div class="form-grid">
            <FieldGroup label="Nama">
              <input v-model="respondent.name" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Jabatan">
              <input v-model="respondent.role" @input="store.persist()" />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
