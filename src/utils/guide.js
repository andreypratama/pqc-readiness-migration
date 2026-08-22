export const GUIDE_NAVIGATION_GROUPS = [
  {
    label: "Dokumen",
    items: [
      { id: "ringkasan", title: "Ringkasan & Informasi Dokumen" },
      { id: "bab1", title: "1. Pendahuluan" },
      { id: "bab2", title: "2. Struktur dan Komponen Instrumen" }
    ]
  },
  {
    label: "Tahapan Pengisian",
    items: [
      { id: "tahap1", title: "3.1 Tahap 1 - Identitas, Profil Organisasi, dan Organisasi Pemasok" },
      { id: "tahap2", title: "3.2 Tahap 2 - Inventarisasi Sistem, SBOM, dan CBOM" },
      { id: "tahap3", title: "3.3 Tahap 3 - Kelemahan Kuantum, Analisis Dampak, dan Upaya Migrasi" },
      { id: "tahap4", title: "3.4 Tahap 4 - Penilaian Model Maturitas (K5)" }
    ]
  },
  {
    label: "Penutup",
    items: [
      { id: "bab4", title: "4. Penutup" }
    ]
  }
];

export const GUIDE_SECTIONS_DETAILED = [
  {
    id: "ringkasan",
    eyebrow: "PETUNJUK TEKNIS",
    title: "Ringkasan & Informasi Dokumen",
    description:
      "Konten bersumber dari dokumen Petunjuk Teknis Penggunaan Instrumen Penilaian Kesiapan Migrasi ke Post-Quantum Cryptography Versi 1.0.",
    blocks: [
      {
        heading: "Tujuan Dokumen",
        paragraphs: [
          "Panduan ini membantu organisasi memahami alur asesmen, pengisian setiap komponen, inventarisasi sistem dan aset kriptografi, analisis risiko kuantum, serta penilaian model maturitas.",
          "Instrumen dirancang sebagai baseline assessment untuk memetakan kesiapan migrasi PQC secara bertahap, terukur, dan berbasis risiko."
        ]
      },
      {
        heading: "Cakupan Utama",
        bullets: [
          "K1 sampai K5",
          "Inventarisasi sistem, SBOM, dan CBOM",
          "Analisis risiko kuantum per sistem",
          "Model maturitas organisasi"
        ]
      }
    ]
  },
  {
    id: "bab1",
    eyebrow: "PETUNJUK TEKNIS",
    title: "1. Pendahuluan",
    description:
      "Bagian ini menjelaskan latar belakang ancaman komputasi kuantum, maksud penyusunan instrumen, ruang lingkup, dan siapa target penggunanya.",
    blocks: [
      {
        heading: "Latar Belakang",
        paragraphs: [
          "Perkembangan komputasi kuantum berpotensi melemahkan algoritma kunci publik klasik seperti RSA dan ECC, sekaligus menurunkan margin keamanan algoritma simetris dan fungsi hash.",
          "Risiko harvest now, decrypt later membuat organisasi perlu membangun kesiapan sejak dini, terutama untuk data strategis dan data dengan masa kerahasiaan panjang."
        ]
      },
      {
        heading: "Target Pengguna",
        paragraphs: [
          "Panduan ini relevan untuk unit keamanan informasi, pengelola TI, pengembang aplikasi, pemilik sistem, serta pihak manajemen yang bertanggung jawab pada kesiapan migrasi."
        ]
      }
    ]
  },
  {
    id: "bab2",
    eyebrow: "PETUNJUK TEKNIS",
    title: "2. Struktur dan Komponen Instrumen",
    description:
      "Instrumen dibagi menjadi komponen identitas, profil organisasi, inventaris aset, analisis risiko, dan model maturitas agar asesmen bisa dilakukan secara sistematis.",
    blocks: [
      {
        heading: "Struktur Umum",
        bullets: [
          "K1: identitas responden dan organisasi",
          "K2: profil organisasi dan organisasi pemasok",
          "K2.3: tim migrasi dan ruang lingkup",
          "K3: inventaris sistem, SBOM, dan CBOM",
          "K4: skor risiko kuantum per sistem",
          "K5: model maturitas organisasi"
        ]
      },
      {
        heading: "Fungsi Utama Instrumen",
        paragraphs: [
          "Instrumen ini membantu memetakan paparan kriptografi, prioritas migrasi, hambatan teknis, dan kesiapan organisasi untuk mengadopsi PQC."
        ]
      }
    ]
  },
  {
    id: "tahap1",
    eyebrow: "PETUNJUK TEKNIS",
    title: "3.1 Tahap 1 - Identitas, Profil Organisasi, dan Organisasi Pemasok",
    description:
      "Tahap awal untuk mengidentifikasi siapa pengisi asesmen, profil risiko awal organisasi, dan hubungan dengan organisasi yang dipasok.",
    blocks: [
      {
        heading: "Cara Pengisian",
        bullets: [
          "Isi identitas organisasi dan responden pada K1.",
          "Jawab seluruh pertanyaan K2.1 berdasarkan kondisi aktual organisasi.",
          "Jika jawaban pemasok adalah YA, lanjutkan pengisian organisasi pemasok di K2.2."
        ]
      },
      {
        heading: "Hasil Profil Organisasi",
        paragraphs: [
          "Hasil profil awal digunakan untuk mengelompokkan organisasi ke dalam kategori seperti Cryptography Experts, Urgent Adopters, atau Regular Adopter."
        ]
      }
    ]
  },
  {
    id: "tahap2",
    eyebrow: "PETUNJUK TEKNIS",
    title: "3.2 Tahap 2 - Inventarisasi Sistem, SBOM, dan CBOM",
    description:
      "Tahap inventaris adalah fondasi seluruh penilaian. Semua sistem, komponen software, dan penggunaan algoritma kriptografi perlu dicatat dengan jelas.",
    blocks: [
      {
        heading: "Urutan yang Disarankan",
        bullets: [
          "Mulai dari K3.1 untuk mencatat sistem/aplikasi/aset.",
          "Lengkapi K3.2 untuk komponen software pendukung.",
          "Lengkapi K3.3 untuk algoritma, protokol, dan rencana migrasi."
        ]
      },
      {
        heading: "Prinsip Pengisian",
        paragraphs: [
          "Semakin lengkap inventaris, semakin akurat hasil analisis risiko dan rekomendasi migrasinya.",
          "SBOM dan CBOM membantu mengidentifikasi dependensi vendor, library, dan titik perubahan algoritma yang perlu diprioritaskan."
        ]
      }
    ]
  },
  {
    id: "tahap3",
    eyebrow: "PETUNJUK TEKNIS",
    title: "3.3 Tahap 3 - Kelemahan Kuantum, Analisis Dampak, dan Upaya Migrasi",
    description:
      "Tahap ini dilakukan per sistem untuk menghasilkan skor risiko kuantum dan rekomendasi prioritas migrasi.",
    blocks: [
      {
        heading: "Komponen Penilaian",
        bullets: [
          "K4.1 mengevaluasi kelemahan algoritma terhadap ancaman kuantum.",
          "K4.2 mengevaluasi dampak bisnis, kerahasiaan, integritas, dan autentikasi.",
          "K4.3 mengevaluasi hambatan, kesiapan teknis, dan upaya migrasi."
        ]
      },
      {
        heading: "Output",
        paragraphs: [
          "Skor risiko per sistem disimpan kembali ke inventaris sistem dan menjadi dasar rekomendasi tindakan lanjutan.",
          "Semakin tinggi skor, semakin tinggi prioritas migrasi dan eskalasinya."
        ]
      }
    ]
  },
  {
    id: "tahap4",
    eyebrow: "PETUNJUK TEKNIS",
    title: "3.4 Tahap 4 - Penilaian Model Maturitas (K5)",
    description:
      "Tahap ini mengukur kesiapan organisasi dari delapan aspek prioritas seperti kolaborasi, kesadaran, tata kelola, hingga strategi keamanan kriptografi.",
    blocks: [
      {
        heading: "Aturan Pengisian",
        bullets: [
          "Setiap aspek diwakili satu pertanyaan utama.",
          "Pilih satu level yang paling menggambarkan kondisi organisasi saat ini.",
          "Tambahkan bukti dukung untuk memperkuat hasil penilaian."
        ]
      },
      {
        heading: "Domain yang Diukur",
        bullets: [
          "Kolaborasi",
          "Kesadaran",
          "Tata Kelola",
          "Kebijakan & Regulasi",
          "Ketersediaan PQC",
          "Pendekatan Hibrida",
          "Strategi Keamanan Kriptografi",
          "Pengetahuan tentang Migrasi PQC"
        ]
      }
    ]
  },
  {
    id: "bab4",
    eyebrow: "PETUNJUK TEKNIS",
    title: "4. Penutup",
    description:
      "Migrasi menuju PQC memerlukan pendekatan bertahap dan berkelanjutan. Inventaris, analisis risiko, dan kesiapan tata kelola harus diperbarui secara berkala.",
    blocks: [
      {
        heading: "Pesan Utama",
        paragraphs: [
          "Keberhasilan migrasi tidak hanya ditentukan oleh penggantian algoritma, tetapi juga oleh kesiapan organisasi, proses bisnis, arsitektur sistem, dukungan vendor, dan strategi jangka panjang.",
          "Asesmen perlu diulang secara berkala agar organisasi selalu memiliki gambaran terkini atas aset kriptografi dan prioritas migrasinya."
        ]
      }
    ]
  }
];

export function createGuideNavigationGroups() {
  return GUIDE_NAVIGATION_GROUPS;
}

export function createGuideDropdownOptions() {
  return GUIDE_NAVIGATION_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      value: item.id,
      label: item.title
    }))
  );
}
