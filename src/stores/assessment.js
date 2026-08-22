import { defineStore } from "pinia";
import {
  calculateCompletion,
  calculateK43Score,
  calculateRiskSummary,
  createDefaultAssessmentState,
  createDemoData,
  createEmptyCbom,
  createEmptySbom,
  createEmptyStakeholder,
  createEmptySupplier,
  createEmptySystem,
  createEmptyTeamMember,
  deriveProfileResult,
  ensureRiskRecord,
  migrateAssessmentState,
  summarizeCounts
} from "../utils/assessment.js";
import {
  clearAssessment,
  loadAssessment,
  saveAssessment
} from "../utils/storage.js";

export const useAssessmentStore = defineStore("assessment", {
  state: () => ({
    draft: createDefaultAssessmentState(),
    loaded: false
  }),
  getters: {
    completion: (state) => calculateCompletion(state.draft),
    counts: (state) => summarizeCounts(state.draft),
    profileResult: (state) => deriveProfileResult(state.draft.k21),
    currentRisk(state) {
      const systemId = state.draft.risks.selectedSystemId;
      if (!systemId) {
        return null;
      }
      return state.draft.risks.bySystem[systemId] || null;
    }
  },
  actions: {
    load() {
      this.draft = loadAssessment();
      this.loaded = true;
    },
    persist() {
      this.draft.meta.updatedAt = new Date().toISOString();
      saveAssessment(this.draft);
    },
    patch(mutator) {
      mutator(this.draft);
      this.persist();
    },
    importJson(text) {
      const parsed = JSON.parse(text);
      this.draft = migrateAssessmentState(parsed);
      this.persist();
    },
    exportJson() {
      return JSON.stringify(this.draft, null, 2);
    },
    reset() {
      this.draft = createDefaultAssessmentState();
      clearAssessment();
      this.persist();
    },
    loadDemo() {
      this.draft = createDemoData();
      this.persist();
    },
    addRespondent() {
      this.patch((draft) => {
        draft.k1.respondents.push({ name: "", role: "" });
      });
    },
    removeRespondent(index) {
      this.patch((draft) => {
        draft.k1.respondents.splice(index, 1);
        if (draft.k1.respondents.length === 0) {
          draft.k1.respondents.push({ name: "", role: "" });
        }
      });
    },
    addSupplier() {
      this.patch((draft) => {
        draft.suppliers.push(createEmptySupplier());
      });
    },
    removeSupplier(index) {
      this.patch((draft) => {
        draft.suppliers.splice(index, 1);
      });
    },
    addTeamMember() {
      this.patch((draft) => {
        draft.k23.teamMembers.push(createEmptyTeamMember());
      });
    },
    removeTeamMember(index) {
      this.patch((draft) => {
        draft.k23.teamMembers.splice(index, 1);
      });
    },
    addStakeholder() {
      this.patch((draft) => {
        draft.k23.stakeholders.push(createEmptyStakeholder());
      });
    },
    removeStakeholder(index) {
      this.patch((draft) => {
        draft.k23.stakeholders.splice(index, 1);
      });
    },
    addSystem() {
      this.patch((draft) => {
        draft.systems.push(createEmptySystem(draft.systems));
      });
    },
    removeSystem(index) {
      this.patch((draft) => {
        const [removed] = draft.systems.splice(index, 1);
        if (removed?.id) {
          delete draft.risks.bySystem[removed.id];
          if (draft.risks.selectedSystemId === removed.id) {
            draft.risks.selectedSystemId = "";
          }
        }
      });
    },
    addSbom() {
      this.patch((draft) => {
        draft.sbom.push(createEmptySbom(draft.sbom));
      });
    },
    removeSbom(index) {
      this.patch((draft) => {
        draft.sbom.splice(index, 1);
      });
    },
    addCbom() {
      this.patch((draft) => {
        draft.cbom.push(createEmptyCbom(draft.cbom));
      });
    },
    removeCbom(index) {
      this.patch((draft) => {
        draft.cbom.splice(index, 1);
      });
    },
    selectRiskSystem(systemId) {
      this.patch((draft) => {
        draft.risks.selectedSystemId = systemId;
        ensureRiskRecord(draft, systemId);
      });
    },
    refreshRiskSummary(systemId) {
      this.patch((draft) => {
        const record = ensureRiskRecord(draft, systemId);
        if (!record) {
          return;
        }

        const k43 = calculateK43Score(record.k43Answers);
        const summary = calculateRiskSummary({
          k41Score: Number(record.k41Score || 0),
          k42Score: Number(record.k42Score || 0),
          k43Score: Number(k43.score || 0)
        });
        const system = draft.systems.find((item) => item.id === systemId);
        if (system) {
          system.riskScore = summary.score ?? "";
          system.recommendation = summary.recommendation;
        }
      });
    }
  }
});
