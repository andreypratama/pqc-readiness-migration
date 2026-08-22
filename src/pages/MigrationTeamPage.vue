<script setup>
import FieldGroup from "../components/FieldGroup.vue";
import SectionCard from "../components/SectionCard.vue";
import { TEAM_ROLES } from "../data/question-bank.js";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">K2.3</p>
            <h3>Penentuan tim migrasi</h3>
          </div>
        </div>
      </template>

      <div class="form-grid">
        <FieldGroup label="Nama Tim / Gugus Tugas">
          <input v-model="store.draft.k23.teamName" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Tanggal Pembentukan">
          <input v-model="store.draft.k23.formedDate" type="date" @change="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Dasar Hukum / SK" class="span-2">
          <textarea v-model="store.draft.k23.legalBasis" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Jumlah sistem/aplikasi yang dimigrasikan">
          <input v-model="store.draft.k23.systemScopeCount" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Target waktu penyelesaian">
          <input v-model="store.draft.k23.targetTimeline" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Fokus prioritas migrasi" class="span-2">
          <textarea v-model="store.draft.k23.priorityFocus" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Sistem yang dikecualikan sementara" class="span-2">
          <textarea v-model="store.draft.k23.temporarilyExcluded" @input="store.persist()" />
        </FieldGroup>
        <FieldGroup label="Ketergantungan pihak eksternal" class="span-2">
          <textarea v-model="store.draft.k23.externalDependencies" @input="store.persist()" />
        </FieldGroup>
      </div>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Struktur tim</p>
            <h3>Anggota pelaksana</h3>
          </div>
          <button class="btn btn--secondary" @click="store.addTeamMember()">Tambah anggota</button>
        </div>
      </template>

      <div class="record-list">
        <article
          v-for="(member, index) in store.draft.k23.teamMembers"
          :key="index"
          class="record-card"
        >
          <div class="record-card__head">
            <strong>Anggota {{ index + 1 }}</strong>
            <button class="btn btn--ghost" @click="store.removeTeamMember(index)">Hapus</button>
          </div>
          <div class="form-grid">
            <FieldGroup label="Peran dalam tim">
              <select v-model="member.role" @change="store.persist()">
                <option value="">Pilih peran</option>
                <option v-for="role in TEAM_ROLES" :key="role" :value="role">{{ role }}</option>
              </select>
            </FieldGroup>
            <FieldGroup label="Nama">
              <input v-model="member.name" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Jabatan di organisasi">
              <input v-model="member.orgRole" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Unit / Divisi">
              <input v-model="member.unit" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Lingkup tanggung jawab" class="span-2">
              <textarea v-model="member.scope" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Kontak / Email">
              <input v-model="member.contact" @input="store.persist()" />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Stakeholder</p>
            <h3>Pemangku kepentingan internal</h3>
          </div>
          <button class="btn btn--secondary" @click="store.addStakeholder()">
            Tambah stakeholder
          </button>
        </div>
      </template>

      <div class="record-list">
        <article
          v-for="(stakeholder, index) in store.draft.k23.stakeholders"
          :key="index"
          class="record-card"
        >
          <div class="record-card__head">
            <strong>Stakeholder {{ index + 1 }}</strong>
            <button class="btn btn--ghost" @click="store.removeStakeholder(index)">Hapus</button>
          </div>
          <div class="form-grid">
            <FieldGroup label="Nama / Jabatan">
              <input v-model="stakeholder.name" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Unit / Divisi">
              <input v-model="stakeholder.unit" @input="store.persist()" />
            </FieldGroup>
            <FieldGroup label="Kepentingan terhadap migrasi" class="span-2">
              <textarea v-model="stakeholder.interest" @input="store.persist()" />
            </FieldGroup>
          </div>
        </article>
      </div>
    </SectionCard>
  </div>
</template>
