<script setup>
import { computed, ref } from "vue";
import SectionCard from "../components/SectionCard.vue";
import { useAssessmentStore } from "../stores/assessment.js";

const store = useAssessmentStore();
const importError = ref("");
const exportedJson = computed(() => store.exportJson());

function downloadJson() {
  const blob = new Blob([exportedJson.value], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "pqc-central-assessment.json";
  link.click();
  URL.revokeObjectURL(link.href);
}

function importFromFile(event) {
  const [file] = event.target.files || [];
  if (!file) {
    return;
  }

  importError.value = "";
  file.text()
    .then((text) => store.importJson(text))
    .catch(() => {
      importError.value = "File JSON tidak valid atau tidak dapat dibaca.";
    });
}

function confirmReset() {
  if (window.confirm("Hapus seluruh draft di browser ini?")) {
    store.reset();
  }
}
</script>

<template>
  <div class="page-content">
    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">Review</p>
            <h3>Kelola data browser</h3>
          </div>
        </div>
      </template>
      <p class="lead">
        Semua data saat ini disimpan di browser lokal. Anda bisa ekspor, impor kembali, atau reset draft kapan saja.
      </p>
      <div class="stack-actions">
        <button class="btn btn--primary" @click="downloadJson()">Export JSON</button>
        <label class="btn btn--secondary file-btn">
          Import JSON
          <input type="file" accept="application/json" @change="importFromFile" />
        </label>
        <button class="btn btn--ghost" @click="store.loadDemo()">Load demo data</button>
        <button class="btn btn--danger" @click="confirmReset()">Reset draft</button>
      </div>
      <p v-if="importError" class="error-text">{{ importError }}</p>
    </SectionCard>

    <SectionCard>
      <template #header>
        <div class="section-heading">
          <div>
            <p class="eyebrow">JSON</p>
            <h3>Snapshot data saat ini</h3>
          </div>
        </div>
      </template>
      <textarea class="json-preview" :value="exportedJson" readonly />
    </SectionCard>
  </div>
</template>
