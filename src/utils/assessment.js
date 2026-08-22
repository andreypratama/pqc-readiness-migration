import {
  K21_QUESTIONS,
  K42_QUESTIONS,
  K43_QUESTIONS,
  K5_DOMAINS
} from "../data/question-bank.js";

export const ASSESSMENT_SCHEMA_VERSION = 1;

export function createDefaultAssessmentState() {
  const k21 = Object.fromEntries(
    K21_QUESTIONS.map((_, index) => [index + 1, { answer: "", evidence: "" }])
  );
  const k5 = Object.fromEntries(
    K5_DOMAINS.map((domain) => [domain.id, { level: "", evidence: "" }])
  );

  return {
    meta: {
      schemaVersion: ASSESSMENT_SCHEMA_VERSION,
      createdAt: new Date().toISOString(),
      updatedAt: null
    },
    k1: {
      date: "",
      organizationName: "",
      sector: "",
      iiv: "",
      phone: "",
      email: "",
      respondents: [{ name: "", role: "" }]
    },
    k21,
    suppliers: [],
    k23: {
      teamName: "",
      formedDate: "",
      legalBasis: "",
      systemScopeCount: "",
      targetTimeline: "",
      priorityFocus: "",
      temporarilyExcluded: "",
      externalDependencies: "",
      teamMembers: [],
      stakeholders: []
    },
    systems: [],
    sbom: [],
    cbom: [],
    risks: {
      selectedSystemId: "",
      bySystem: {}
    },
    k5
  };
}

export function withUpdatedMeta(state) {
  return {
    ...state,
    meta: {
      ...state.meta,
      schemaVersion: ASSESSMENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString()
    }
  };
}

export function migrateAssessmentState(input) {
  if (!input || typeof input !== "object") {
    return createDefaultAssessmentState();
  }

  const base = createDefaultAssessmentState();
  const merged = {
    ...base,
    ...input,
    meta: {
      ...base.meta,
      ...(input.meta || {}),
      schemaVersion: ASSESSMENT_SCHEMA_VERSION
    },
    k1: {
      ...base.k1,
      ...(input.k1 || {}),
      respondents:
        input.k1?.respondents?.length > 0
          ? input.k1.respondents
          : base.k1.respondents
    },
    k23: {
      ...base.k23,
      ...(input.k23 || {}),
      teamMembers: input.k23?.teamMembers || [],
      stakeholders: input.k23?.stakeholders || []
    },
    systems: input.systems || [],
    sbom: input.sbom || [],
    cbom: input.cbom || [],
    risks: {
      ...base.risks,
      ...(input.risks || {}),
      bySystem: input.risks?.bySystem || {}
    },
    k5: input.k5 || {},
    suppliers: input.suppliers || [],
    k21: input.k21 || {}
  };

  return merged;
}

export function nextEntityId(prefix, list) {
  return `${prefix}-${String(list.length + 1).padStart(3, "0")}`;
}

export function deriveProfileResult(answers) {
  const a = answers || {};

  if (a[1]?.answer === "YA" || a[2]?.answer === "YA") {
    return {
      label: "Cryptography Experts",
      description:
        "Organisasi memiliki kapasitas atau peran kriptografi yang kuat sehingga siap menjadi penggerak migrasi lebih awal."
    };
  }

  if ([4, 5, 6, 7, 8].some((key) => a[key]?.answer === "YA")) {
    return {
      label: "Urgent Adopters",
      description:
        "Terdapat faktor risiko dan paparan jangka panjang yang membuat migrasi PQC perlu diprioritaskan."
    };
  }

  if ([1, 2, 4, 5, 6, 7, 8].every((key) => a[key]?.answer === "TIDAK")) {
    return {
      label: "Regular Adopter",
      description:
        "Urgensi migrasi relatif lebih rendah, namun inventarisasi dan kesiapan tetap perlu dibangun sejak dini."
    };
  }

  return {
    label: "Belum Tergambar",
    description:
      "Lengkapi jawaban profil organisasi untuk melihat indikasi posisi organisasi."
  };
}

export function calculateK43Score(answers) {
  const normalized = answers || [];
  const answeredCount = normalized.filter((item) => item?.answer).length;
  const blockerCount = normalized.filter((item) => item?.answer === "TIDAK").length;

  if (answeredCount < K43_QUESTIONS.length) {
    return {
      score: null,
      label: "Lengkapi seluruh pertanyaan upaya migrasi."
    };
  }

  if (blockerCount <= 4) {
    return { score: 1, label: "1 - Low (<=4 tahun)" };
  }

  if (blockerCount <= 7) {
    return { score: 2, label: "2 - Medium (5-8 tahun)" };
  }

  return { score: 3, label: "3 - High (>8 tahun)" };
}

export function calculateRiskSummary({ k41Score, k42Score, k43Score }) {
  const scores = [k41Score, k42Score, k43Score].filter((item) => Number.isFinite(Number(item)));
  if (scores.length === 0) {
    return {
      score: null,
      recommendation: "Pilih sistem dan lengkapi penilaian K4 untuk melihat rekomendasi."
    };
  }

  const score = Math.max(...scores.map(Number));
  const recommendationMap = {
    0: "Tidak ada risiko. Tetap pantau perkembangan standar PQC dan evaluasi berkala.",
    1: "Risiko rendah. Mulai inventarisasi aset kriptografi dan susun strategi migrasi awal.",
    2: "Risiko sedang. Tindakan diperlukan. Siapkan roadmap dan mulai uji coba implementasi quantum-safe.",
    3: "Risiko tinggi. Prioritaskan migrasi dalam jangka pendek dan siapkan sumber daya pendukung.",
    4: "Risiko akut. Lakukan eskalasi dan penanganan prioritas sesegera mungkin."
  };

  return {
    score,
    recommendation: recommendationMap[score] || recommendationMap[0]
  };
}

export function ensureRiskRecord(state, systemId) {
  if (!systemId) {
    return null;
  }

  state.risks.bySystem[systemId] ||= {
    k41Score: "",
    k42Score: "",
    k43Answers: K43_QUESTIONS.map(() => ({ answer: "", note: "" }))
  };

  return state.risks.bySystem[systemId];
}

export function calculateCompletion(state) {
  const k1Required = [
    state.k1.date,
    state.k1.organizationName,
    state.k1.sector,
    state.k1.iiv
  ];
  const k1Percent = Math.round(
    (k1Required.filter(Boolean).length / k1Required.length) * 100
  );

  const k21Answered = Object.values(state.k21 || {}).filter((item) => item?.answer).length;
  const k21Percent = Math.round((k21Answered / K21_QUESTIONS.length) * 100);

  const teamFilled =
    state.k23.teamName || state.k23.teamMembers.length || state.k23.stakeholders.length;
  const k23Percent = teamFilled ? 100 : 0;

  const systemPercent = state.systems.length ? 100 : 0;
  const sbomPercent = state.sbom.length ? 100 : 0;
  const cbomPercent = state.cbom.length ? 100 : 0;
  const riskPercent = Object.keys(state.risks.bySystem || {}).length ? 100 : 0;
  const k5Percent = Math.round(
    (Object.values(state.k5 || {}).filter((item) => item?.level !== undefined).length /
      K5_DOMAINS.length) *
      100
  );

  const sections = [
    { id: "k1", label: "K1 Identitas", percent: k1Percent },
    { id: "k21", label: "K2 Profil Organisasi", percent: k21Percent },
    { id: "k23", label: "K2.3 Tim Migrasi", percent: k23Percent },
    { id: "systems", label: "K3 Inventaris Sistem", percent: systemPercent },
    { id: "sbom", label: "K3.2 SBOM", percent: sbomPercent },
    { id: "cbom", label: "K3.3 CBOM", percent: cbomPercent },
    { id: "risk", label: "K4 Risiko Kuantum", percent: riskPercent },
    { id: "k5", label: "K5 Maturitas", percent: k5Percent }
  ];

  const total = Math.round(
    sections.reduce((sum, item) => sum + item.percent, 0) / sections.length
  );

  return {
    percent: total,
    sections
  };
}

export function summarizeCounts(state) {
  return {
    respondents: state.k1.respondents.length,
    suppliers: state.suppliers.length,
    systems: state.systems.length,
    sbom: state.sbom.length,
    cbom: state.cbom.length,
    risks: Object.keys(state.risks.bySystem || {}).length
  };
}

export function createDemoData() {
  const state = createDefaultAssessmentState();
  state.k1.date = "2026-08-22";
  state.k1.organizationName = "PT Contoh Infrastruktur";
  state.k1.sector = "keuangan";
  state.k1.iiv = "YA";
  state.k1.respondents = [{ name: "Ayu", role: "Lead Security Architect" }];
  state.k21 = {
    4: { answer: "YA", evidence: "Data transaksi jangka panjang" },
    6: { answer: "YA", evidence: "Sistem layanan publik kritikal" }
  };
  state.k23.teamName = "Tim Migrasi PQC PT Contoh Infrastruktur";
  state.k23.teamMembers = [
    {
      role: "Manajer Migrasi",
      name: "Bima",
      orgRole: "Head of Enterprise Architecture",
      unit: "TI Strategis",
      scope: "Koordinasi seluruh program migrasi",
      contact: "bima@example.org"
    }
  ];
  state.systems = [
    {
      id: "SYS-001",
      name: "Core Signing Gateway",
      owner: "Direktorat Operasional",
      purpose: "Tanda tangan dan distribusi kunci",
      status: "Aktif",
      readiness: "Sedang",
      riskScore: 2,
      recommendation: "Mulai pilot hybrid cryptography"
    }
  ];
  state.sbom = [
    {
      id: "SBOM-001",
      systemId: "SYS-001",
      systemName: "Core Signing Gateway",
      component: "OpenSSL",
      type: "Library",
      version: "3.0.x",
      vendor: "OpenSSL Project"
    }
  ];
  state.cbom = [
    {
      id: "CBOM-001",
      systemId: "SYS-001",
      sbomId: "SBOM-001",
      systemName: "Core Signing Gateway",
      component: "OpenSSL",
      algorithm: "RSA",
      keyLength: "2048",
      agility: "Ya",
      migrationPlan: "Dalam Proses"
    }
  ];
  state.risks.selectedSystemId = "SYS-001";
  state.risks.bySystem["SYS-001"] = {
    k41Score: 2,
    k42Score: 2,
    k43Answers: K43_QUESTIONS.map((_, index) => ({
      answer: index < 5 ? "TIDAK" : "YA",
      note: ""
    }))
  };
  state.k5 = {
    Kolaborasi: { level: "2", evidence: "Sudah koordinasi dengan vendor dan regulator." }
  };
  return withUpdatedMeta(state);
}

export function createEmptySupplier() {
  return { name: "", sector: "", answers: {} };
}

export function createEmptyTeamMember() {
  return {
    role: "",
    name: "",
    orgRole: "",
    unit: "",
    scope: "",
    contact: ""
  };
}

export function createEmptyStakeholder() {
  return {
    name: "",
    unit: "",
    interest: ""
  };
}

export function createEmptySystem(existing) {
  return {
    id: nextEntityId("SYS", existing),
    name: "",
    owner: "",
    purpose: "",
    users: "",
    status: "Aktif",
    url: "",
    mode: "Online",
    api: "",
    dataCategory: "",
    lifespan: "",
    developer: "",
    mandate: "",
    cryptoAvailable: "Ya",
    bomAvailability: "Tidak ada sama sekali",
    technicalCompetency: "Ya",
    readiness: "Sedang",
    action: "",
    riskScore: "",
    recommendation: ""
  };
}

export function createEmptySbom(existing) {
  return {
    id: nextEntityId("SBOM", existing),
    systemId: "",
    systemName: "",
    component: "",
    type: "Library",
    version: "",
    dependency: "",
    vendor: "",
    notes: ""
  };
}

export function createEmptyCbom(existing) {
  return {
    id: nextEntityId("CBOM", existing),
    systemId: "",
    sbomId: "",
    systemName: "",
    component: "",
    algorithm: "",
    keyLength: "",
    mode: "",
    function: "",
    keyLocation: "",
    protocol: "",
    agility: "Ya",
    migrationPlan: "Belum Dimulai",
    strategy: ""
  };
}
