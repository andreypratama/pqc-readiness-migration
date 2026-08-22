<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import SectionCard from "../components/SectionCard.vue";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();
const completion = computed(() => store.completion);
const counts = computed(() => store.counts);
</script>

<template>
  <section class="section active">
    <div class="metric">
      <div class="box card">
        Progress
        <b>{{ completion.percent }}%</b>
        <span class="mini">asesmen keseluruhan</span>
      </div>
      <div class="box card">
        Sistem
        <b>{{ counts.systems }}</b>
        <span class="mini">inventaris</span>
      </div>
      <div class="box card">
        SBOM
        <b>{{ counts.sbom }}</b>
        <span class="mini">komponen</span>
      </div>
      <div class="box card">
        CBOM
        <b>{{ counts.cbom }}</b>
        <span class="mini">aset kriptografi</span>
      </div>
    </div>

    <SectionCard>
      <template #header>
        <div>
          <h3>Mulai / Lanjutkan Asesmen</h3>
        </div>
      </template>
      <div class="info">
        Isi asesmen secara bertahap. Data tersimpan otomatis di browser ini dan dapat diekspor sebagai JSON.
      </div>
      <div class="footer-actions">
        <span class="note">Alur mengikuti K1 → K2 → K2.3 → K3 → K4 → K5.</span>
        <RouterLink to="/k1" class="btn btn--primary">Mulai K1 →</RouterLink>
      </div>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="toolbar">
          <div>
            <h3>Progress Area Asesmen</h3>
            <span class="mini">Ringkasan kelengkapan per tahap.</span>
          </div>
          <RouterLink to="/review" class="btn">Review & Data</RouterLink>
        </div>
      </template>
      <div class="timeline">
        <div v-for="item in completion.sections" :key="item.id" class="prog-row">
          <div class="prog-row__top">
            <span>{{ item.label }}</span>
            <span>{{ item.percent }}%</span>
          </div>
          <div class="bar"><i :style="{ width: `${item.percent}%` }" /></div>
        </div>
      </div>
    </SectionCard>
  </section>
</template>
