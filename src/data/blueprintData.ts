import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Bahasa Bali
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Bahasa Bali Kelas VI
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menggunakan anggah-ungguhing basa Bali secara santun dalam berkomunikasi dengan guru.',
    indikatorSoal:
      'Disajikan empat pilihan kalimat bahasa Bali, peserta didik dapat menentukan kalimat berbahasa alus yang tepat saat berbicara dengan ibu guru.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu mengalihragamkan kalimat berbahasa Bali andap menjadi ragam bahasa alus.',
    indikatorSoal:
      'Disajikan gambar dan kalimat bahasa Bali andap tentang bertani di sawah, peserta didik dapat menentukan bentuk kalimat alus yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan penggunaan lengkara alus dan lengkara andap dalam teks sederhana.',
    indikatorSoal:
      'Disajikan empat buah kalimat bahasa Bali, peserta didik dapat mengidentifikasi dua nomor kalimat yang termasuk lengkara alus.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Lengkara & Tata Basa',
    tujuanPembelajaran:
      'Peserta didik mampu menyusun kata-kata acak menjadi kalimat bahasa Bali yang runtut dan bermakna.',
    indikatorSoal:
      'Disajikan gambar Taman Ujung beserta potongan kata acak bernomor, peserta didik dapat menentukan urutan nomor yang membentuk kalimat tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Lengkara & Tata Basa',
    tujuanPembelajaran:
      'Peserta didik mampu melengkapi kalimat rumpang menggunakan kruna pangiket (kata hubung) yang sesuai.',
    indikatorSoal:
      'Disajikan kalimat rumpang yang menyatakan hubungan sebab-akibat, peserta didik dapat memilih kruna pangiket yang paling tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca dan mengalihaksarakan kalimat beraksara Bali ke dalam tulisan Latin.',
    indikatorSoal:
      'Disajikan kalimat beraksara Bali tentang larangan meracun ikan, peserta didik dapat menentukan hasil transliterasi Latin yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca kalimat beraksara Bali yang menggunakan gantungan dan pengangge suara dengan tepat.',
    indikatorSoal:
      'Disajikan kalimat beraksara Bali dengan taling (é) dan guwung, peserta didik dapat menentukan bacaan Latin yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menuliskan frasa bahasa Bali ke dalam aksara Bali sesuai pasang aksara.',
    indikatorSoal:
      'Disajikan frasa "Karesikan palemahan", peserta didik dapat memilih penulisan aksara Bali yang tepat beserta pengangge pepet dan adeg-adeg.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca aksara Bali yang mengandung bisah, pepet, dan gantungan suku kembung.',
    indikatorSoal:
      'Disajikan kalimat beraksara Bali tentang memelihara burung, peserta didik dapat menentukan hasil pembacaan Latin yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan penulisan aksara Bali pada frasa benda tradisional Bali.',
    indikatorSoal:
      'Disajikan gambar capil dan frasa "bucun capil", peserta didik dapat memilih penulisan aksara Bali yang paling tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menulis kalimat bahasa Bali ke dalam aksara Bali dengan gantungan, surang, dan cecek.',
    indikatorSoal:
      'Disajikan kalimat "Banjar ngaé kranjang", peserta didik dapat menentukan penulisan aksara Bali yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Lengkara & Tata Basa',
    tujuanPembelajaran:
      'Peserta didik mampu menyusun kata acak menjadi kalimat bahasa Bali berpola SPOK.',
    indikatorSoal:
      'Disajikan enam kata acak bernomor tentang penggunaan komputer, peserta didik dapat menentukan susunan nomor kalimat yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu memilih penulisan aksara Bali yang benar pada kalimat nasihat.',
    indikatorSoal:
      'Disajikan kalimat "Tusing dadi banggi tekén timpal", peserta didik dapat menentukan sesuratan aksara Bali yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu memahami padanan kruna alus untuk aktivitas kebersihan diri sehari-hari.',
    indikatorSoal:
      'Disajikan kalimat tentang mencuci tangan sebelum makan, peserta didik dapat menentukan bentuk raos alus dari "ngumbah lima".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bentuk kruna alus dari kata kerja umum dalam bahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat "Madé majalan ka sekolah", peserta didik dapat menentukan raos alus dari kruna "majalan".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu mengubah kruna alus menjadi kruna andap secara tepat.',
    indikatorSoal:
      'Disajikan kalimat yang mengandung kata "malancaran", peserta didik dapat menentukan padanan raos andapnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu mengganti kosakata andap menjadi alus singgih sesuai konteks kalimat.',
    indikatorSoal:
      'Disajikan kalimat tentang Ida Pedanda di dapur, peserta didik dapat menentukan kruna alus dari "paon".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu mengubah kalimat andap menjadi kalimat alus secara utuh.',
    indikatorSoal:
      'Disajikan kalimat "Ia mamaca buku di perpustakaan", peserta didik dapat memilih ubahan kalimat alus yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan kruna alus singgih sesuai subjek kalimat yang dihormati.',
    indikatorSoal:
      'Disajikan perbandingan kalimat dengan subjek siswa dan ibu guru, peserta didik dapat melengkapi kalimat dengan kruna alus singgih untuk "ningehang".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca kata tunggal beraksara Bali dengan adeg-adeg di akhir kata.',
    indikatorSoal:
      'Disajikan kata beraksara Bali "ᬧᬸᬭᬩ᭄", peserta didik dapat menentukan bacaan Latinnya secara tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi raos alus dari kruna kerja di lingkungan rumah.',
    indikatorSoal:
      'Disajikan kalimat tentang menanam tanaman di pekarangan, peserta didik dapat menentukan raos alus dari kruna "mamula".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Budaya & Kawruh Basa',
    tujuanPembelajaran:
      'Peserta didik mampu mengenal lokasi tempat suci bersejarah di Provinsi Bali.',
    indikatorSoal:
      'Disajikan gambar Pura Tirta Empul, peserta didik dapat menentukan kabupaten tempat Pura Tirta Empul berada.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menuliskan kata berimbuhan konsonan rangkap (guwung) dalam aksara Bali.',
    indikatorSoal:
      'Disajikan kruna "sregep", peserta didik dapat memilih penulisan aksara Bali yang benar dengan guwung ra lan pepet.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menggunakan kruna alus dalam aktivitas transaksi jual beli di pasar.',
    indikatorSoal:
      'Disajikan gambar pedagang pepaya di pasar dan kalimat rumpang, peserta didik dapat menentukan bentuk alus dari kruna "meli".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca kalimat ajakan sederhana dalam aksara Bali.',
    indikatorSoal:
      'Disajikan kalimat ajakan belajar beraksara Bali, peserta didik dapat menentukan hasil alih aksara Latin yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Lengkara & Tata Basa',
    tujuanPembelajaran:
      'Peserta didik mampu melengkapi kalimat majemuk pertentangan dengan kruna pangiket yang tepat.',
    indikatorSoal:
      'Disajikan kalimat rumpang tentang dua keadaan yang berlawanan, peserta didik dapat menentukan kruna pangiket pertentangan yang sesuai.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menulis kalimat sederhana tentang kebersihan sekolah dalam aksara Bali.',
    indikatorSoal:
      'Disajikan kalimat "Nyampat di natah sekolah", peserta didik dapat menentukan penulisan aksara Bali yang paling tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Sor Singgih Basa Bali',
    tujuanPembelajaran:
      'Peserta didik mampu melengkapi kalimat dengan kruna alus singgih yang tepat untuk kepala sekolah.',
    indikatorSoal:
      'Disajikan kalimat rumpang tentang Bapak Kepala Sekolah di ruang guru, peserta didik dapat memilih kruna alus singgih yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Lengkara & Tata Basa',
    tujuanPembelajaran:
      'Peserta didik mampu menyusun kata acak bertema hidup bersih menjadi kalimat bahasa Bali yang padu.',
    indikatorSoal:
      'Disajikan lima kata acak bernomor tentang mencuci tangan memakai sabun, peserta didik dapat menentukan urutan nomor yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu menuliskan nama bunga khas Bali dalam aksara Bali menggunakan surang dan pepet.',
    indikatorSoal:
      'Disajikan gambar bunga pucuk dan frasa "sekar pucuk", peserta didik dapat menentukan sesuratan aksara Bali yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam Bahasa Bali.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus soal tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('aksara')) {
    return 'Aksara Bali';
  }
  if (t.includes('sor singgih') || t.includes('alus') || t.includes('andap')) {
    return 'Sor Singgih Basa Bali';
  }
  if (t.includes('lengkara') || t.includes('pangiket') || t.includes('tata basa')) {
    return 'Lengkara & Tata Basa';
  }
  if (t.includes('budaya') || t.includes('pura') || t.includes('genah')) {
    return 'Budaya & Kawruh Basa';
  }
  return 'Bahasa Bali';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
