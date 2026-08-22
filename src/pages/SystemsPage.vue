<script setup>
import FieldGroup from "../components/FieldGroup.vue";
import SectionCard from "../components/SectionCard.vue";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K3.1</p>
            <h3>Inventarisasi sistem / aplikasi / aset</h3>
          </div>
          <button class="btn btn--primary" @click="store.addSystem()">Tambah sistem</button>
        </div>
      </template>

      <div v-if="store.draft.systems.length === 0" class="empty-state">
        Belum ada sistem. Tambahkan sistem pertama untuk mulai memetakan inventaris.
      </div>

      <div v-else class="record-list">
        <article v-for="(system, index) in store.draft.systems" :key="system.id" class="record-card">
          <div class="record-card__head">
            <div>
              <strong>{{ system.id }}</strong>
              <p class="muted">{{ system.name || "Draft sistem baru" }}</p>
            </div>
            <button class="btn btn--ghost" @click="store.removeSystem(index)">Hapus</button>
          </div>

          <div class="form-grid">
            <FieldGroup label="Nama Sistem / Aplikasi / Aset">
              <input v-model="system.name" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Lokasi / Pemilik">
              <input v-model="system.owner" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Tujuan Penggunaan" class="span-2">
              <textarea v-model="system.purpose" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Sasaran Pengguna">
              <input v-model="system.users" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Status Penggunaan">
              <input v-model="system.status" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="URL">
              <input v-model="system.url" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Mode Layanan">
              <input v-model="system.mode" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="API / Layanan Eksternal" class="span-2">
              <textarea v-model="system.api" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Kategori Data">
              <textarea v-model="system.dataCategory" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Data Lifespan">
              <input v-model="system.lifespan" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Pengembang Sistem">
              <textarea v-model="system.developer" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Mandat Khusus">
              <textarea v-model="system.mandate" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Ketersediaan Fungsi Kriptografi">
              <input v-model="system.cryptoAvailable" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Ketersediaan SBOM / CBOM">
              <input v-model="system.bomAvailability" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Kompetensi Teknis Internal">
              <input v-model="system.technicalCompetency" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Tingkat Kesiapan Migrasi PQC">
              <input v-model="system.readiness" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Tindakan">
              <textarea v-model="system.action" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Skor Risiko Kuantum">
              <input :value="system.riskScore" disabled />
            </FieldGroup>
            <FieldGroup label="Rekomendasi" class="span-2">
              <textarea :value="system.recommendation" disabled />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
