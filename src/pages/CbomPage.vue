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
            <p class="eyebrow">K3.3</p>
            <h3>Cryptography Bill of Materials</h3>
          </div>
          <button class="btn btn--primary" @click="store.addCbom()">Tambah CBOM</button>
        </div>
      </template>

      <div v-if="store.draft.cbom.length === 0" class="empty-state">
        Belum ada aset kriptografi yang dicatat.
      </div>

      <div v-else class="record-list">
        <article v-for="(item, index) in store.draft.cbom" :key="item.id" class="record-card">
          <div class="record-card__head">
            <div>
              <strong>{{ item.id }}</strong>
              <p class="muted">{{ item.algorithm || "Draft aset kriptografi" }}</p>
            </div>
            <button class="btn btn--ghost" @click="store.removeCbom(index)">Hapus</button>
          </div>
          <div class="form-grid">
            <FieldGroup label="ID Sistem">
              <input v-model="item.systemId" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="ID SBOM">
              <input v-model="item.sbomId" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Nama Sistem / Aset">
              <input v-model="item.systemName" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Nama Komponen">
              <input v-model="item.component" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Algoritma">
              <input v-model="item.algorithm" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Panjang Kunci / Output Hash">
              <input v-model="item.keyLength" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Mode Operasi / Parameter">
              <input v-model="item.mode" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Fungsi">
              <input v-model="item.function" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Lokasi Penyimpanan Kunci">
              <input v-model="item.keyLocation" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Protokol Terkait">
              <input v-model="item.protocol" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Dukungan Cryptographic Agility">
              <input v-model="item.agility" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Rencana Migrasi">
              <input v-model="item.migrationPlan" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Strategi Migrasi" class="span-2">
              <textarea v-model="item.strategy" @input="store.persist()" />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
