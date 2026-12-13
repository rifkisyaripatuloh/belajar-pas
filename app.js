const QUESTIONS = [
  {
    tag: "Memahami Materi Baru",
    question: "Saat guru atau dosen menjelaskan bab baru yang cukup rumit, cara apa yang paling cepat bikin kamu paham?",
    options: [
      { label: "Melihat diagram, grafik, atau ilustrasi di slide/papan tulis", style: "visual" },
      { label: "Mendengarkan penjelasan lisan atau rekaman sambil fokus menyimak", style: "auditori" },
      { label: "Langsung mencoba contoh soal atau mempraktikkannya sendiri", style: "kinestetik" }
    ]
  },
  {
    tag: "Mencatat di Kelas",
    question: "Seperti apa gaya catatan belajar andalanmu saat sekolah atau kuliah?",
    options: [
      { label: "Ringkas dalam bentuk poin, panah, atau latihan kasus yang langsung dikerjakan", style: "kinestetik" },
      { label: "Penuh stabilo warna-warni, kotak penting, dan skema mind map", style: "visual" },
      { label: "Catatan pendek saja, karena lebih ingat apa yang diucapkan pengajar", style: "auditori" }
    ]
  },
  {
    tag: "Persiapan Ujian",
    question: "Menjelang UTBK, UTS, atau UAS, aktivitas belajar mana yang terasa paling efektif buatmu?",
    options: [
      { label: "Membaca ulang sambil menjelaskan materinya dengan suara keras ke diri sendiri atau teman", style: "auditori" },
      { label: "Membuat rangkuman visual (tabel perbandingan, bagan, flashcard bergambar)", style: "visual" },
      { label: "Mengerjakan tryout, simulasi soal, atau belajar sambil bergerak/ganti posisi", style: "kinestetik" }
    ]
  },
  {
    tag: "Menghafal Konsep",
    question: "Kalau harus menghafal istilah biologi, rumus fisika, atau pasal hukum, cara mana yang paling nempel?",
    options: [
      { label: "Mengingat letak tulisan, warna tinta, atau bentuk gambarnya di halaman buku", style: "visual" },
      { label: "Menulisnya berulang kali atau mengaitkannya dengan pengalaman/gerakan nyata", style: "kinestetik" },
      { label: "Mengucapkannya berulang-ulang seperti irama atau lagu", style: "auditori" }
    ]
  },
  {
    tag: "Sumber Belajar Favorit",
    question: "Saat mencari bahan belajar tambahan di internet, format mana yang paling sering kamu pilih?",
    options: [
      { label: "Podcast edukasi atau video penjelasan dosen yang enak didengar sambil rebahan", style: "auditori" },
      { label: "Infografis, slide presentasi rapi, atau video animasi penuh visual", style: "visual" },
      { label: "Kuis interaktif, tutorial langkah demi langkah, atau proyek mini", style: "kinestetik" }
    ]
  },
  {
    tag: "Belajar Kelompok",
    question: "Saat belajar kelompok bareng teman SMA atau teman kuliah, peran apa yang paling kamu sukai?",
    options: [
      { label: "Membagi topik lalu berdiskusi dan saling tanya-jawab secara lisan", style: "auditori" },
      { label: "Langsung praktik mengerjakan soal bareng atau bikin simulasi", style: "kinestetik" },
      { label: "Merapikan alur materi di papan tulis, kertas, atau slide bersama", style: "visual" }
    ]
  },
  {
    tag: "Saat Terdistraksi",
    question: "Hal apa yang biasanya paling cepat membuyarkan konsentrasimu saat belajar?",
    options: [
      { label: "Ruangan berantakan atau tampilan catatan yang terlalu penuh teks tanpa jeda", style: "visual" },
      { label: "Harus duduk diam terlalu lama tanpa aktivitas tangan atau jeda gerak", style: "kinestetik" },
      { label: "Suara bising, obrolan orang di sekitar, atau notifikasi audio", style: "auditori" }
    ]
  },
  {
    tag: "Mengingat Kejadian",
    question: "Saat mencoba mengingat kembali jawaban ketika ujian berlangsung, apa yang muncul di pikiranmu?",
    options: [
      { label: "Bayangan halaman catatan, bagan, atau posisi gambar di buku", style: "visual" },
      { label: "Suara guru/dosen atau suaramu sendiri saat membahas materi itu", style: "auditori" },
      { label: "Ingatan tentang langkah pengerjaan atau contoh kasus yang pernah kamu latih", style: "kinestetik" }
    ]
  }
];

const STYLE_PROFILES = {
  visual: {
    name: "Visual",
    chipClass: "chip-visual",
    title: "Tipe Belajar Visual",
    summary: "Kamu paling mudah memahami dan mengingat informasi saat melihat bentuk, warna, tata letak, dan hubungan antar-konsep secara visual.",
    tips: [
      "Ubah bab panjang menjadi mind map, diagram alur, atau tabel perbandingan satu halaman.",
      "Gunakan kode warna (misalnya kuning untuk definisi, biru untuk rumus, hijau untuk contoh soal).",
      "Pilih video animasi konsep atau slide ringkas sebelum membaca buku teks tebal.",
      "Tempelkan sticky notes berisi poin kunci di meja belajar agar sering terlihat."
    ]
  },
  auditori: {
    name: "Auditori",
    chipClass: "chip-auditori",
    title: "Tipe Belajar Auditori",
    summary: "Kamu menyerap materi paling cepat lewat pendengaran, diskusi verbal, intonasi penjelasan, dan mengulang konsep dengan suara.",
    tips: [
      "Gunakan teknik Feynman: jelaskan ulang materi dengan suaramu sendiri seolah mengajari teman.",
      "Rekam rangkuman singkat dalam bentuk voice note lalu dengarkan ulang saat perjalanan.",
      "Belajar bareng teman untuk sesi tanya-jawab lisan atau debat ringan topik kuliah/sekolah.",
      "Cari tempat belajar yang tenang atau pakai white noise lembut jika sekitar sedang ramai."
    ]
  },
  kinestetik: {
    name: "Kinestetik",
    chipClass: "chip-kinestetik",
    title: "Tipe Belajar Kinestetik",
    summary: "Kamu paling cepat paham saat belajar sambil melakukan sesuatu — mencoba soal langsung, menulis ulang, atau mengaitkan teori dengan praktik nyata.",
    tips: [
      "Jangan hanya membaca teori: langsung kerjakan 3–5 soal latihan setelah memahami konsep dasar.",
      "Gunakan teknik Pomodoro (25 menit fokus, 5 menit berdiri/stretching) agar tidak jenuh duduk.",
      "Buat catatan singkat dengan tulisan tangan atau gunakan kartu flashcard fisik untuk diacak.",
      "Hubungkan materi abstrak dengan studi kasus sehari-hari, eksperimen kecil, atau simulasi."
    ]
  }
};

const QUESTION_VECTORS = [
  // 1. Memahami Materi Baru
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="42" y="18" width="128" height="74" rx="12" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2" />
      <path d="M58 40H110M58 54H98" stroke="#4F46E5" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round" />
      <rect x="120" y="34" width="34" height="28" rx="6" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8" />
      <path d="M127 52L134 45L140 50L148 41" stroke="#4F46E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="204" cy="48" r="22" fill="#FEF3C7" stroke="#D97706" stroke-width="2" class="vector-float" />
      <path d="M204 36V44M195 40L199 44M213 40L209 44" stroke="#D97706" stroke-width="2" stroke-linecap="round" />
      <circle cx="204" cy="52" r="6" fill="#D97706" class="vector-pulse" />
    </svg>
  `,
  // 2. Mencatat di Kelas
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="66" y="16" width="96" height="78" rx="10" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2" />
      <path d="M84 34H142" stroke="#F59E0B" stroke-width="6" stroke-linecap="round" stroke-opacity="0.55" />
      <path d="M84 50H136M84 64H124" stroke="#4F46E5" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" />
      <rect x="84" y="74" width="38" height="10" rx="5" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.5" />
      <g class="vector-float">
        <path d="M174 72L204 34L214 42L184 80L170 84L174 72Z" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" stroke-linejoin="round" />
      </g>
    </svg>
  `,
  // 3. Persiapan Ujian
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="18" width="92" height="74" rx="10" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2" />
      <circle cx="72" cy="38" r="7" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8" />
      <path d="M69 38L71 40L75 36" stroke="#0D9488" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M88 38H128M68 56H126M68 72H112" stroke="#4F46E5" stroke-opacity="0.35" stroke-width="2.8" stroke-linecap="round" />
      <circle cx="192" cy="55" r="26" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" />
      <circle cx="192" cy="55" r="20" stroke="#4F46E5" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="5 4" class="vector-spin-slow" />
      <path d="M192 43V55L200 60" stroke="#4F46E5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  // 4. Menghafal Konsep
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="130" cy="55" r="24" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.2" class="vector-pulse" />
      <circle cx="130" cy="55" r="9" fill="#4F46E5" />
      <circle cx="62" cy="38" r="14" fill="#CCFBF1" stroke="#0D9488" stroke-width="2" class="vector-float" />
      <circle cx="198" cy="38" r="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2" class="vector-float" />
      <circle cx="198" cy="80" r="12" fill="#EEF2FF" stroke="#6366F1" stroke-width="2" />
      <path d="M76 42L107 51M184 42L153 51M186 76L151 62" stroke="#4F46E5" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="4 4" />
    </svg>
  `,
  // 5. Sumber Belajar Favorit
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="64" y="20" width="132" height="66" rx="10" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2" />
      <path d="M48 88H212" stroke="#18181B" stroke-opacity="0.2" stroke-width="4" stroke-linecap="round" />
      <circle cx="114" cy="53" r="16" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" class="vector-pulse" />
      <path d="M110 47L121 53L110 59V47Z" fill="#4F46E5" />
      <path d="M148 45V61M158 39V67M168 47V59" stroke="#0D9488" stroke-width="3" stroke-linecap="round" class="vector-wave" />
    </svg>
  `,
  // 6. Belajar Kelompok
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="72" cy="64" r="16" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" />
      <circle cx="130" cy="48" r="18" fill="#CCFBF1" stroke="#0D9488" stroke-width="2" class="vector-float" />
      <circle cx="188" cy="64" r="16" fill="#FEF3C7" stroke="#D97706" stroke-width="2" />
      <path d="M88 57C100 44 110 42 112 43" stroke="#4F46E5" stroke-width="2" stroke-dasharray="4 4" />
      <path d="M148 43C156 44 166 50 172 57" stroke="#0D9488" stroke-width="2" stroke-dasharray="4 4" />
      <rect x="108" y="16" width="44" height="16" rx="8" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.8" class="vector-pulse" />
      <circle cx="122" cy="24" r="2" fill="#4F46E5" />
      <circle cx="130" cy="24" r="2" fill="#4F46E5" />
      <circle cx="138" cy="24" r="2" fill="#4F46E5" />
    </svg>
  `,
  // 7. Saat Terdistraksi
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M130 20L164 33V56C164 76 149 88 130 94C111 88 96 76 96 56V33L130 20Z" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.2" />
      <circle cx="130" cy="54" r="12" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2" />
      <circle cx="130" cy="54" r="4" fill="#4F46E5" class="vector-pulse" />
      <circle cx="62" cy="38" r="9" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8" class="vector-float" />
      <circle cx="198" cy="40" r="10" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8" class="vector-wave" />
      <circle cx="192" cy="78" r="7" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8" class="vector-float" />
    </svg>
  `,
  // 8. Mengingat Kejadian
  `
    <svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="118" cy="52" r="26" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.2" />
      <path d="M137 71L156 89" stroke="#4F46E5" stroke-width="4" stroke-linecap="round" />
      <path d="M107 52L115 60L131 44" stroke="#0D9488" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="vector-pulse" />
      <rect x="170" y="24" width="42" height="24" rx="8" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8" class="vector-float" />
      <rect x="176" y="58" width="38" height="22" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8" class="vector-wave" />
    </svg>
  `
];

const STYLE_VECTORS = {
  visual: `
    <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="56" r="24" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" class="vector-float" />
      <circle cx="48" cy="56" r="8" fill="#4F46E5" />
      <path d="M72 56H104" stroke="#4F46E5" stroke-width="2" stroke-dasharray="4 4" />
      <rect x="104" y="20" width="84" height="30" rx="10" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2" />
      <rect x="114" y="31" width="38" height="8" rx="4" fill="#4F46E5" fill-opacity="0.25" />
      <circle cx="172" cy="35" r="6" fill="#F59E0B" class="vector-pulse" />
      <rect x="104" y="60" width="84" height="30" rx="10" fill="#FFFFFF" stroke="#6366F1" stroke-width="2" />
      <path d="M116 75L128 69L140 79L156 67L174 75" stroke="#4F46E5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  auditori: `
    <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="56" r="38" stroke="#0D9488" stroke-opacity="0.22" stroke-width="2" class="vector-wave" />
      <circle cx="110" cy="56" r="48" stroke="#0D9488" stroke-opacity="0.14" stroke-width="2" class="vector-wave-delay" />
      <path d="M84 58V48C84 33.64 95.64 22 110 22C124.36 22 136 33.64 136 48V58" stroke="#0D9488" stroke-width="3" stroke-linecap="round" />
      <rect x="76" y="54" width="14" height="26" rx="7" fill="#CCFBF1" stroke="#0D9488" stroke-width="2.2" />
      <rect x="130" y="54" width="14" height="26" rx="7" fill="#CCFBF1" stroke="#0D9488" stroke-width="2.2" />
      <path d="M98 62V72M106 55V77M114 59V73M122 63V70" stroke="#0D9488" stroke-width="2.6" stroke-linecap="round" class="vector-pulse" />
    </svg>
  `,
  kinestetik: `
    <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="28" width="46" height="46" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2" class="vector-float" />
      <path d="M69 39L59 53H68L64 64L76 49H67L69 39Z" fill="#D97706" />
      <circle cx="145" cy="56" r="24" stroke="#D97706" stroke-width="2.2" stroke-dasharray="6 4" class="vector-spin-slow" />
      <circle cx="145" cy="56" r="12" fill="#FFFFFF" stroke="#D97706" stroke-width="2.2" />
      <path d="M92 51H116" stroke="#D97706" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 4" />
      <circle cx="174" cy="28" r="5" fill="#4F46E5" class="vector-pulse" />
    </svg>
  `
};

const HERO_PREVIEWS = {
  visual: {
    chip: "Tipe Dominan: Visual",
    chipClass: "chip-visual",
    title: "Kamu lebih cepat paham lewat gambar, warna, dan peta konsep.",
    tips: [
      "Pakai mind map & stabilo berkode warna",
      "Ubah materi panjang jadi diagram ringkas",
      "Tonton video animasi konsep sebelum baca buku"
    ]
  },
  auditori: {
    chip: "Tipe Dominan: Auditori",
    chipClass: "chip-auditori",
    title: "Kamu paling mudah menyerap materi lewat suara dan diskusi lisan.",
    tips: [
      "Jelaskan ulang materi dengan suaramu sendiri",
      "Rekam rangkuman singkat jadi voice note",
      "Belajar bareng teman dengan tanya-jawab lisan"
    ]
  },
  kinestetik: {
    chip: "Tipe Dominan: Kinestetik",
    chipClass: "chip-kinestetik",
    title: "Kamu cepat paham saat langsung mencoba soal dan praktik nyata.",
    tips: [
      "Langsung kerjakan 3–5 latihan soal setelah baca teori",
      "Gunakan siklus Pomodoro 25 menit + jeda gerak",
      "Buat flashcard fisik atau simulasi kasus nyata"
    ]
  }
};

const state = {
  currentView: "landing",
  currentQuestion: 0,
  answers: Array(QUESTIONS.length).fill(null),
  userName: "",
  userEmail: ""
};

const views = {
  landing: document.getElementById("view-landing"),
  quiz: document.getElementById("view-quiz"),
  form: document.getElementById("view-form"),
  result: document.getElementById("view-result")
};

const elCounter = document.getElementById("quiz-counter");
const elProgressFill = document.getElementById("progress-fill");
const elProgressWrap = document.getElementById("progress-bar-wrap");
const elStepDots = document.getElementById("quiz-step-dots");
const elQuizCard = document.getElementById("quiz-card");
const elQuizVectorStage = document.getElementById("quiz-vector-stage");
const elQuestionTag = document.getElementById("question-tag");
const elQuestionText = document.getElementById("question-text");
const elOptionsList = document.getElementById("options-list");
const btnPrevQuestion = document.getElementById("btn-prev-question");

const heroVectorStage = document.getElementById("hero-vector-stage");
const heroPreviewBody = document.getElementById("hero-preview-body");
const heroPreviewChip = document.getElementById("hero-preview-chip");
const heroPreviewTitle = document.getElementById("hero-preview-title");
const heroPreviewTips = document.getElementById("hero-preview-tips");

const leadForm = document.getElementById("lead-form");
const inputName = document.getElementById("input-name");
const inputEmail = document.getElementById("input-email");
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");

function showView(viewKey) {
  state.currentView = viewKey;
  Object.entries(views).forEach(([key, section]) => {
    const isActive = key === viewKey;
    section.hidden = !isActive;
    section.classList.toggle("active", isActive);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  state.currentQuestion = 0;
  state.answers = Array(QUESTIONS.length).fill(null);
  renderQuestion();
  showView("quiz");
}

function renderStepDots() {
  if (!elStepDots) return;
  elStepDots.innerHTML = "";
  const current = state.currentQuestion;

  QUESTIONS.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "step-dot";
    const isAnswered = state.answers[idx] !== null;
    const isCurrent = idx === current;
    const canJump = isAnswered || isCurrent || idx <= current;

    if (isCurrent) dot.classList.add("current");
    if (isAnswered) dot.classList.add("answered");

    dot.disabled = !canJump;
    dot.setAttribute("aria-label", `Soal ${idx + 1}`);

    if (isAnswered && !isCurrent) {
      dot.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5L10 17.5L19 7.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    } else {
      dot.textContent = String(idx + 1);
    }

    if (canJump && !isCurrent) {
      dot.addEventListener("click", () => {
        state.currentQuestion = idx;
        renderQuestion();
      });
    }

    elStepDots.appendChild(dot);
  });
}

function renderQuestion() {
  const index = state.currentQuestion;
  const total = QUESTIONS.length;
  const item = QUESTIONS[index];
  const selectedStyle = state.answers[index];

  elCounter.textContent = `Pertanyaan ${index + 1} dari ${total}`;
  const pct = ((index + 1) / total) * 100;
  elProgressFill.style.width = `${pct}%`;
  elProgressWrap.setAttribute("aria-valuenow", String(index + 1));

  renderStepDots();

  if (elQuizVectorStage) {
    elQuizVectorStage.removeAttribute("data-active-tint");
    elQuizVectorStage.innerHTML = QUESTION_VECTORS[index] || "";
  }

  elQuestionTag.textContent = item.tag;
  elQuestionText.textContent = item.question;

  if (elQuizCard && elQuizCard.classList) {
    elQuizCard.classList.remove("question-enter");
    void elQuizCard.offsetWidth;
    elQuizCard.classList.add("question-enter");
  }

  elOptionsList.innerHTML = "";
  const letters = ["A", "B", "C"];

  item.options.forEach((opt, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    if (selectedStyle === opt.style) {
      btn.classList.add("selected");
    }

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = letters[optIdx];

    const textSpan = document.createElement("span");
    textSpan.className = "option-label-text";
    textSpan.textContent = opt.label;

    const trailSpan = document.createElement("span");
    trailSpan.className = "option-trail";
    trailSpan.setAttribute("aria-hidden", "true");
    trailSpan.innerHTML = selectedStyle === opt.style
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#4F46E5"/><path d="M8 12.5L10.8 15.2L16.2 9.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);
    btn.appendChild(trailSpan);

    if (elQuizVectorStage) {
      btn.addEventListener("mouseenter", () => {
        elQuizVectorStage.setAttribute("data-active-tint", opt.style);
      });
      btn.addEventListener("mouseleave", () => {
        elQuizVectorStage.removeAttribute("data-active-tint");
      });
      btn.addEventListener("focus", () => {
        elQuizVectorStage.setAttribute("data-active-tint", opt.style);
      });
      btn.addEventListener("blur", () => {
        elQuizVectorStage.removeAttribute("data-active-tint");
      });
    }

    btn.addEventListener("click", () => handleSelectAnswer(opt.style));
    elOptionsList.appendChild(btn);
  });

  btnPrevQuestion.disabled = index === 0;
}

function handleSelectAnswer(style) {
  state.answers[state.currentQuestion] = style;

  if (state.currentQuestion < QUESTIONS.length - 1) {
    state.currentQuestion += 1;
    renderQuestion();
  } else {
    showView("form");
    inputName.focus();
  }
}

function computeScores() {
  const counts = { visual: 0, auditori: 0, kinestetik: 0 };
  state.answers.forEach((ans) => {
    if (ans && counts[ans] !== undefined) {
      counts[ans] += 1;
    }
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const topStyle = sorted[0][0];
  return { counts, topStyle };
}

function renderResult() {
  const { counts, topStyle } = computeScores();
  const profile = STYLE_PROFILES[topStyle];
  const total = QUESTIONS.length;

  const greetingEl = document.getElementById("result-greeting");
  const emblemEl = document.getElementById("result-vector-emblem");
  const badgeEl = document.getElementById("result-badge");
  const titleEl = document.getElementById("result-title");
  const summaryEl = document.getElementById("result-summary");
  const barsEl = document.getElementById("score-bars");
  const tipsEl = document.getElementById("result-tips");

  if (emblemEl) {
    emblemEl.innerHTML = STYLE_VECTORS[topStyle] || "";
  }
  greetingEl.textContent = `Halo, ${state.userName}! Ini hasil kuis gaya belajarmu (${state.userEmail}):`;
  badgeEl.className = `style-chip ${profile.chipClass}`;
  badgeEl.textContent = `Dominan ${profile.name}`;
  titleEl.textContent = profile.title;
  summaryEl.textContent = profile.summary;

  barsEl.innerHTML = "";
  const styleOrder = [
    { key: "visual", label: "Visual", barClass: "bar-visual" },
    { key: "auditori", label: "Auditori", barClass: "bar-auditori" },
    { key: "kinestetik", label: "Kinestetik", barClass: "bar-kinestetik" }
  ];

  const barFills = [];
  styleOrder.forEach(({ key, label, barClass }) => {
    const score = counts[key];
    const percent = Math.round((score / total) * 100);

    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <div class="bar-label">
        <span>${label}</span>
        <span>${percent}% (${score}/${total})</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill ${barClass}" style="width: 0%" data-target-width="${percent}%"></div>
      </div>
    `;
    barsEl.appendChild(row);
    const fillEl = row.querySelector ? row.querySelector(".bar-fill") : null;
    if (fillEl) {
      barFills.push({ el: fillEl, target: `${percent}%` });
    }
  });

  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(() => {
      barFills.forEach(({ el, target }) => {
        el.style.width = target;
      });
    });
  } else {
    barFills.forEach(({ el, target }) => {
      el.style.width = target;
    });
  }

  tipsEl.innerHTML = "";
  profile.tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsEl.appendChild(li);
  });
}

// Event Listeners
document.querySelectorAll("[data-start-quiz]").forEach((btn) => {
  btn.addEventListener("click", startQuiz);
});

document.getElementById("nav-brand").addEventListener("click", (e) => {
  e.preventDefault();
  showView("landing");
});

document.getElementById("btn-exit-quiz").addEventListener("click", () => {
  showView("landing");
});

btnPrevQuestion.addEventListener("click", () => {
  if (state.currentQuestion > 0) {
    state.currentQuestion -= 1;
    renderQuestion();
  }
});

document.getElementById("btn-back-to-quiz").addEventListener("click", () => {
  state.currentQuestion = QUESTIONS.length - 1;
  renderQuestion();
  showView("quiz");
});

leadForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameVal = inputName.value.trim();
  const emailVal = inputEmail.value.trim();
  let isValid = true;

  errorName.textContent = "";
  errorEmail.textContent = "";

  if (nameVal.length < 2) {
    errorName.textContent = "Masukkan nama minimal 2 huruf.";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    errorEmail.textContent = "Masukkan format email yang valid (contoh: nama@email.com).";
    isValid = false;
  }

  if (!isValid) return;

  state.userName = nameVal;
  state.userEmail = emailVal;
  renderResult();
  showView("result");
});

document.getElementById("btn-retake").addEventListener("click", () => {
  leadForm.reset();
  errorName.textContent = "";
  errorEmail.textContent = "";
  startQuiz();
});

document.getElementById("btn-home").addEventListener("click", () => {
  showView("landing");
});

// Interactive Hero Preview Switcher & Scroll Reveal
function renderHeroPreview(styleKey) {
  const data = HERO_PREVIEWS[styleKey];
  if (!data || !heroVectorStage || !heroPreviewChip || !heroPreviewTitle || !heroPreviewTips) return;

  heroVectorStage.innerHTML = STYLE_VECTORS[styleKey] || "";
  heroPreviewChip.className = `style-chip ${data.chipClass}`;
  heroPreviewChip.textContent = data.chip;
  heroPreviewTitle.textContent = data.title;

  heroPreviewTips.innerHTML = "";
  data.tips.forEach((tipText) => {
    const li = document.createElement("li");
    li.textContent = tipText;
    heroPreviewTips.appendChild(li);
  });

  if (heroPreviewBody && heroPreviewBody.classList) {
    heroPreviewBody.classList.remove("is-switching");
    void heroPreviewBody.offsetWidth;
    heroPreviewBody.classList.add("is-switching");
  }
}

const previewTabs = document.querySelectorAll("[data-preview-style]");
if (previewTabs && previewTabs.length > 0) {
  previewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const styleKey = tab.getAttribute("data-preview-style");
      previewTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderHeroPreview(styleKey);
    });
  });
  renderHeroPreview("visual");
}

const revealElements = document.querySelectorAll(".reveal");
if (revealElements && revealElements.length > 0) {
  if (typeof IntersectionObserver === "function") {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
}

