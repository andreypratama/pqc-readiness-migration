export const SECTORS = [
  "administrasi pemerintahan",
  "energi dan sumber daya mineral",
  "transportasi",
  "keuangan",
  "kesehatan",
  "teknologi informasi dan komunikasi",
  "pangan",
  "pertahanan",
  "sektor lain yang ditetapkan oleh Presiden"
];

export const TEAM_ROLES = [
  "Penanggung Jawab Utama (CISO / Kepala Keamanan Informasi)",
  "Manajer Migrasi",
  "Perwakilan Unit TI",
  "Pengelola Sistem (System / Infrastructure Administrator)",
  "Pemilik Aplikasi (Application Owner)"
];

export const K21_QUESTIONS = [
  "Apakah organisasi Anda mengembangkan atau menyediakan standar atau protokol kriptografi?",
  "Apakah organisasi Anda mengembangkan, memelihara, atau menyediakan infrastruktur kriptografi?",
  "Seberapa banyak dari kriptografi ini yang didasarkan pada teori tingkat lanjut seperti blockchain, MPC, atau sejenisnya?",
  "Apakah organisasi Anda menangani data rahasia yang memiliki jangka waktu kerahasiaan panjang?",
  "Apakah organisasi Anda menangani data pribadi yang memiliki jangka waktu kerahasiaan panjang?",
  "Apakah organisasi Anda memproduksi sistem yang krusial bagi keberlangsungan fungsi kelompok masyarakat dalam skala besar?",
  "Apakah organisasi Anda memproduksi sistem dengan masa penggunaan yang panjang, misalnya lebih dari 10 tahun?",
  "Apakah organisasi Anda memasok kepada setidaknya satu organisasi yang akan menjawab YA pada salah satu pertanyaan nomor 4 sampai 7?"
];

export const K42_QUESTIONS = [
  "Apakah sistem/aplikasi menggunakan kriptografi untuk melindungi komunikasi (data in transit)?",
  "Apakah tujuan utama penggunaan kriptografi adalah menjaga kerahasiaan informasi?",
  "Apakah ada kemungkinan pihak lain mencegat informasi yang telah dienkripsi?",
  "Apakah informasi tersebut perlu tetap dirahasiakan selama setidaknya 10 tahun?",
  "Apakah sistem/aplikasi menggunakan kriptografi untuk memastikan Anda berhubungan dengan pihak yang benar?",
  "Apakah sistem/aplikasi menggunakan kriptografi untuk menyimpan informasi dengan aman (data at rest)?",
  "Apakah ada kemungkinan entitas eksternal mendapatkan akses ke data tersebut?",
  "Apakah data tersebut perlu tetap bersifat rahasia selama setidaknya 10 tahun?",
  "Apakah sistem/aplikasi menggunakan kriptografi untuk membuktikan atau menetapkan identitas (data in use)?",
  "Apakah Anda menggunakan tanda tangan digital?",
  "Apakah tanda tangan digital tersebut berlaku setidaknya selama 10 tahun?",
  "Apakah kriptografi digunakan untuk memberikan akses (keaslian/otentikasi)?",
  "Apakah sistem/aplikasi menggunakan kriptografi untuk mencegah manipulasi informasi (integritas)?"
];

export const K43_QUESTIONS = [
  "Apakah organisasi memiliki kebijakan formal atau roadmap migrasi kriptografi?",
  "Apakah organisasi memiliki inventaris aset kriptografi yang lengkap, akurat, dan termutakhir?",
  "Apakah organisasi memiliki dokumentasi teknis aset kriptografi yang sesuai dengan inventaris tersebut?",
  "Apakah sistem memungkinkan penggantian algoritma secara modular (crypto-agile)?",
  "Apakah sistem memungkinkan penggunaan algoritma yang dapat dikonfigurasi tanpa perubahan kode sumber?",
  "Apakah organisasi hanya memiliki satu sistem atau aplikasi yang perlu dimigrasikan ke PQC?",
  "Apakah organisasi memiliki regulasi, standar teknis, dan persyaratan kepatuhan untuk migrasi PQC?",
  "Apakah organisasi dapat memulai migrasi PQC tanpa menunggu panduan resmi?",
  "Apakah organisasi menggunakan library terbuka atau vendor yang dapat dimodifikasi dengan relatif mudah?",
  "Apakah perangkat keras kriptografi telah menggunakan algoritma PQC yang relevan?",
  "Apakah perangkat keras telah diuji atau disimulasikan untuk menjalankan PQC tanpa hambatan performa besar?",
  "Apakah sistem mendukung penggunaan PQC dalam mode hybrid?",
  "Apakah organisasi memiliki tim teknis yang memahami PQC?"
];

export const K5_DOMAINS = [
  {
    id: "Kolaborasi",
    question:
      "Bagaimana tingkat kolaborasi organisasi dengan ekosistem dalam mendukung migrasi menuju PQC?"
  },
  {
    id: "Kesadaran",
    question:
      "Sejauh mana tingkat kesadaran organisasi terhadap kebutuhan migrasi menuju PQC dan dampaknya?"
  },
  {
    id: "Tata Kelola",
    question:
      "Bagaimana tingkat penerapan tata kelola organisasi untuk mendukung migrasi menuju PQC?"
  },
  {
    id: "Kebijakan & Regulasi",
    question:
      "Sejauh mana kebijakan dan regulasi terkait PQC telah dikembangkan dan diterapkan?"
  },
  {
    id: "Ketersediaan PQC",
    question:
      "Sejauh mana organisasi telah mempersiapkan, menilai, dan mengimplementasikan teknologi PQC?"
  },
  {
    id: "Pendekatan Hibrida",
    question:
      "Sejauh mana organisasi telah mempersiapkan pendekatan hybrid klasik + PQC?"
  },
  {
    id: "Strategi Keamanan Kriptografi",
    question:
      "Sejauh mana organisasi telah mengembangkan strategi keamanan kriptografi yang tahan masa depan?"
  },
  {
    id: "Pengetahuan tentang Migrasi PQC",
    question:
      "Sejauh mana tingkat pengetahuan organisasi tentang langkah, kebutuhan, dan pendekatan migrasi PQC?"
  }
];

export const K5_LEVELS = [0, 1, 2, 3, 4, 5].map((level) => ({
  value: String(level),
  title: [
    "Belum Siap",
    "Awal",
    "Berkembang",
    "Terstruktur",
    "Maju",
    "Matang"
  ][level],
  hint: [
    "Belum ada kesiapan yang terlihat.",
    "Kesadaran mulai muncul tetapi belum konsisten.",
    "Sudah ada langkah awal dan inventaris dasar.",
    "Sudah ada struktur, peran, dan pendekatan yang jelas.",
    "Sudah diuji, dijalankan, dan dievaluasi berkala.",
    "Sudah menjadi kemampuan organisasi yang matang."
  ][level]
}));

export const GUIDE_SECTIONS = [
  {
    id: "persiapan",
    title: "1. Persiapan Pengisian",
    body:
      "Mulai dari identitas organisasi, lalu tetapkan siapa yang menjadi responden. Pastikan pengisian dilakukan oleh pihak yang memahami sistem, kriptografi, risiko, dan tata kelola organisasi."
  },
  {
    id: "profil",
    title: "2. Profil Organisasi",
    body:
      "Bagian K2 membantu memetakan urgensi migrasi PQC. Jawaban di tahap ini akan memengaruhi profil awal organisasi, termasuk apakah organisasi termasuk Cryptography Experts, Urgent Adopters, atau Regular Adopter."
  },
  {
    id: "inventaris",
    title: "3. Inventaris Sistem, SBOM, dan CBOM",
    body:
      "Tahap K3 adalah fondasi asesmen. Catat sistem terlebih dahulu, lalu rinci komponen perangkat lunak melalui SBOM dan aset kriptografi melalui CBOM agar risiko per sistem bisa dianalisis dengan lebih akurat."
  },
  {
    id: "risiko",
    title: "4. Risiko Kuantum",
    body:
      "Tahap K4 dilakukan per sistem. Pilih satu sistem, lalu isi skor kelemahan kuantum, analisis dampak, serta hambatan migrasi. Hasil akhirnya adalah rekomendasi prioritas per sistem."
  },
  {
    id: "maturitas",
    title: "5. Model Maturitas",
    body:
      "Tahap K5 menilai kesiapan organisasi secara menyeluruh dari delapan domain. Gunakan bukti dukung untuk memperjelas alasan pemilihan level maturitas."
  }
];
