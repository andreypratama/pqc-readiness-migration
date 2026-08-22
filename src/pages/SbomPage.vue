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
            <p class="eyebrow">K3.2</p>
            <h3>Software Bill of Materials</h3>
          </div>
          <button class="btn btn--primary" @click="store.addSbom()">Tambah SBOM</button>
        </div>
      </template>

      <div v-if="store.draft.sbom.length === 0" class="empty-state">
        Belum ada komponen SBOM.
      </div>

      <div v-else class="record-list">
        <article v-for="(item, index) in store.draft.sbom" :key="item.id" class="record-card">
          <div class="record-card__head">
            <div>
              <strong>{{ item.id }}</strong>
              <p class="muted">{{ item.component || "Draft komponen" }}</p>
            </div>
            <button class="btn btn--ghost" @click="store.removeSbom(index)">Hapus</button>
          </div>
          <div class="form-grid">
            <FieldGroup label="ID Sistem">
              <input v-model="item.systemId" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Nama Sistem / Aset">
              <input v-model="item.systemName" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Nama Komponen">
              <input v-model="item.component" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Tipe">
              <input v-model="item.type" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Versi">
              <input v-model="item.version" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Dependency">
              <input v-model="item.dependency" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Vendor">
              <input v-model="item.vendor" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Keterangan" class="span-2">
              <textarea v-model="item.notes" @input="store.persist()" />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
