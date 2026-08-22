<script setup>
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { useAssessmentStore } from "../stores/assessment.js";

const props = defineProps({
  title: {
    type: String,
    required: true
  }
});

const route = useRoute();
const store = useAssessmentStore();
const isGuidePage = computed(() => route.path === "/guide");

const navItems = [
  {
    label: "Dashboard",
    items: [{ label: "Dashboard", to: "/", icon: "▦" }]
  },
  {
    label: "Asesmen",
    items: [
      { label: "K1 Identitas", to: "/k1", icon: "◉" },
      { label: "K2 Profil Organisasi", to: "/k2", icon: "◫" },
      { label: "K2.3 Tim Migrasi", to: "/k23", icon: "◎" },
      { label: "K4 Analisis Risiko", to: "/k4", icon: "◇" },
      { label: "K5 Model Maturitas", to: "/k5", icon: "◌" },
      { label: "Review & Data", to: "/review", icon: "✓" }
    ]
  },
  {
    label: "Inventory",
    items: [
      { label: "K3.1 Sistem Inventaris", to: "/k31", icon: "▧" },
      { label: "K3.2 SBOM", to: "/k32", icon: "◈" },
      { label: "K3.3 CBOM", to: "/k33", icon: "⊙" }
    ]
  },
  {
    label: "Dokumentasi",
    items: [{ label: "Panduan", to: "/guide", icon: "▤" }]
  }
];

const completion = computed(() => store.completion);
const organizationName = computed(() => store.draft.k1.organizationName || "Belum diisi");
const saveStatus = computed(() =>
  store.draft.meta.updatedAt ? "Tersimpan otomatis" : "Menunggu input"
);
const lastSaved = computed(() => {
  if (!store.draft.meta.updatedAt) {
    return "-";
  }

  return new Date(store.draft.meta.updatedAt).toLocaleString("id-ID");
});
</script>

<template>
  <template v-if="isGuidePage">
    <slot />
  </template>
  <div v-else class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="shield">P</div>
        <div>
          <b>PQC CENTRAL</b>
          <small>Assessment Platform</small>
        </div>
      </div>

      <nav class="nav">
        <template v-for="group in navItems" :key="group.label">
          <div class="nav-label">{{ group.label }}</div>
          <RouterLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            :class="{ active: route.path === item.to }"
          >
            <span class="ico">{{ item.icon }}</span>
            <span>{{ item.label }}</span>
          </RouterLink>
        </template>
      </nav>
    </aside>

    <div class="app-main">
      <header class="topbar">
        <div class="entity">
          ♜ &nbsp; Entitas: <span>{{ organizationName }}</span>⌄
        </div>
        <div class="top-actions">
          <span>ⓘ Bantuan</span>
          <span>♢</span>
          <div class="avatar">AD</div>
          <span>
            Anda<br />
            <small>Contributor</small>
          </span>
        </div>
      </header>

      <main class="page-wrap">
        <div class="page-head">
          <div>
            <h1>{{ props.title }}</h1>
            <p>Workspace asesmen kesiapan migrasi PQC untuk pengisian bertahap dan review cepat.</p>
          </div>
          <div class="autosave">
            ✓ {{ saveStatus }}
          </div>
        </div>
        <div class="layout app-layout">
          <div class="leftcol">
            <slot />
          </div>

          <aside class="rightcol">
            <div class="side-card">
              <h3>PROGRESS ASESMEN</h3>
              <div class="donut" :style="{ '--pct': `${completion.percent}%` }">
                <div class="donut__inner">{{ completion.percent }}%</div>
              </div>
              <div style="margin-top: 14px" class="mini">
                Kelengkapan dihitung dari field inti dan jumlah record.
              </div>
            </div>

            <div class="side-card">
              <h3>PROGRESS PER AREA</h3>
              <div class="progress-list">
                <div
                  v-for="item in completion.sections.slice(0, 5)"
                  :key="item.id"
                  class="prog-row"
                >
                  <div class="prog-row__top">
                    <span>{{ item.label }}</span>
                    <span>{{ item.percent }}%</span>
                  </div>
                  <div class="bar"><i :style="{ width: `${item.percent}%` }" /></div>
                </div>
              </div>
            </div>

            <div class="side-card">
              <h3>
                STATUS ASESMEN
                <span class="status">IN PROGRESS</span>
              </h3>
              <div class="mini">Terakhir disimpan</div>
              <b>{{ lastSaved }}</b>
              <RouterLink to="/" class="btn btn--primary" style="width: 100%; margin-top: 14px">
                Lihat Ringkasan
              </RouterLink>
            </div>

            <div class="side-card">
              <h3>BANTUAN</h3>
              <p class="note">
                Terminologi dan field mengikuti Instrumen Penilaian Kesiapan Migrasi PQC v1.1.
              </p>
              <RouterLink to="/guide" class="btn">Panduan Instrumen</RouterLink>
            </div>
          </aside>
        </div>
      </main>
    </div>
  </div>
</template>
