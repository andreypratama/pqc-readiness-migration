<script setup>
import { ref } from "vue";
import {
  GUIDE_SECTIONS_DETAILED,
  createGuideDropdownOptions,
  createGuideNavigationGroups
} from "../utils/guide.js";

const guideGroups = createGuideNavigationGroups();
const dropdownOptions = createGuideDropdownOptions();
const selectedSection = ref("");

function jumpTo(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function onDropdownChange() {
  if (selectedSection.value) {
    jumpTo(selectedSection.value);
  }
}
</script>

<template>
  <div class="guide-app">
    <aside class="guide-sidebar">
      <div class="guide-brand">
        <div class="shield">P</div>
        <div>
          <b>PQC CENTRAL</b>
          <small>Panduan Instrumen</small>
        </div>
      </div>

      <RouterLink class="back" to="/">← Kembali ke Asesmen</RouterLink>

      <div class="nav-label">DAFTAR ISI</div>
      <template v-for="group in guideGroups" :key="group.label">
        <button
          v-for="item in group.items"
          :key="item.id"
          class="toc-btn"
          type="button"
          @click="jumpTo(item.id)"
        >
          <span>{{ item.title }}</span>
        </button>
      </template>
    </aside>

    <main class="guide-main">
      <div class="guide-topbar">
        <div class="search-wrap">
          <select v-model="selectedSection" class="search" @change="onDropdownChange">
            <option value="">Pilih section panduan untuk lompat cepat...</option>
            <option v-for="option in dropdownOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>
        <div class="search-count">Panduan Instrumen</div>
      </div>

      <div class="guide-content">
        <div class="hero">
          <span class="eyebrow">BADAN SIBER DAN SANDI NEGARA</span>
          <h1>Petunjuk Teknis Penggunaan Instrumen Penilaian Kesiapan Migrasi ke Post-Quantum Cryptography</h1>
          <p>
            Panduan penggunaan instrumen untuk membantu organisasi memahami alur asesmen, pengisian setiap komponen, inventarisasi sistem dan aset kriptografi, analisis risiko kuantum, serta penilaian model maturitas.
          </p>
          <div class="meta-grid">
            <div class="meta">
              <small>Versi Dokumen</small>
              <b>1.0</b>
            </div>
            <div class="meta">
              <small>Unit Penyusun</small>
              <b>Direktorat Kebijakan Teknologi Keamanan Siber dan Sandi</b>
            </div>
            <div class="meta">
              <small>Cakupan</small>
              <b>K1–K5, SBOM, CBOM, Analisis Risiko, Model Maturitas</b>
            </div>
          </div>
        </div>

        <section
          v-for="section in GUIDE_SECTIONS_DETAILED"
          :id="section.id"
          :key="section.id"
          class="guide-section"
        >
          <div class="section-head">
            <div>
              <span class="eyebrow">{{ section.eyebrow }}</span>
              <h2>{{ section.title }}</h2>
              <p>{{ section.description }}</p>
            </div>
          </div>

          <article
            v-for="(block, index) in section.blocks"
            :key="`${section.id}-${index}`"
            class="doc-page"
          >
            <h3 class="docs-subheading">{{ block.heading }}</h3>
            <p v-for="paragraph in block.paragraphs || []" :key="paragraph">{{ paragraph }}</p>
            <ul v-if="block.bullets" class="docs-list">
              <li v-for="bullet in block.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
          </article>
        </section>

        <div class="footer-note">
          Isi panduan ini mengikuti struktur dari draft panduan awal dan diringkas untuk navigasi lebih cepat di aplikasi.
        </div>
      </div>
    </main>
  </div>
</template>
