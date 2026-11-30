import { Question } from '../types';
import imgCarikPadi from '../assets/images/soal_carik_padi_1796016832046.jpg';
import imgTamanUjung from '../assets/images/soal_taman_ujung_1796016833070.jpg';
import imgCapilBali from '../assets/images/soal_capil_bali_1796016832204.jpg';
import imgTirtaEmpul from '../assets/images/soal_tirta_empul_1796016833470.jpg';
import imgGedangPeken from '../assets/images/soal_gedang_peken_1796016834343.jpg';
import imgSekarPucuk from '../assets/images/soal_sekar_pucuk_1796016833387.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA BAHASA BALI (30 SOAL) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'Lengkara betén ené sané patut tuah ....',
    options: [
      { id: 'A', text: 'Tiang lakar matakon ibu guru.' },
      { id: 'B', text: 'Titiang jagi matakén ibu guru.' },
      { id: 'C', text: 'Icang lakar matakon bu guru.' },
      { id: 'D', text: 'Tiang jagi matakon ibu guru.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ring anggah-ungguhing basa Bali, yéning matur ring sang sané patut kasinggihang (sekadi Ibu Guru), patut nganggen basa alus: "Titiang jagi matakén ibu guru."',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Sedang',
    image: imgCarikPadi,
    imageAlt: 'Ilustrasi petani menanam padi di sawah (carik)',
    text: 'I bapa mamula padi di carik. Lengkara punika raos alusné tuah ....',
    options: [
      { id: 'A', text: 'I aji nandur padi di carik.' },
      { id: 'B', text: 'I bapa nandur padi ring bangket.' },
      { id: 'C', text: 'I aji nandur pantun ring bangket.' },
      { id: 'D', text: 'I bapa nandur pantun di uma.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Raos alus kruna: I bapa = I aji, mamula = nandur, padi = pantun, di = ring, carik = bangket. Dadosné: "I aji nandur pantun ring bangket."',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Sedang',
    text: 'Uratiang lengkara ring sor puniki!\n1. Ida kantun marayunan ring pawaregan.\n2. Ia ngubuh paksi kalih ring jero.\n3. Nandur entikan ring wewidangan sekolah.\n4. Ngemaang kuluk ngamah di natahé.\n\nLengkara ring ajeng sané ngranjing lengkara alus tuah nomor ....',
    options: [
      { id: 'A', text: '1 lan 2' },
      { id: 'B', text: '2 lan 3' },
      { id: 'C', text: '1 lan 3' },
      { id: 'D', text: '3 lan 4' },
    ],
    correctAnswer: 'C',
    explanation:
      'Lengkara nomor 1 ("Ida kantun marayunan ring pawaregan") lan nomor 3 ("Nandur entikan ring wewidangan sekolah") nganggen kruna-kruna alus. Nomor 2 nganggen "Ia" (andap) lan nomor 4 nganggen basa andap/kasar ("ngamah").',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Wangun Lengkara (Tata Basa)',
    difficulty: 'Mudah',
    image: imgTamanUjung,
    imageAlt: 'Ilustrasi Taman Ujung dengan kolam dan jembatan batu',
    text: 'magenah (1) – Taman Ujung (2) – Karangasem (3) – ring (4). Sané patut tuah ....',
    options: [
      { id: 'A', text: '1-3-4-2' },
      { id: 'B', text: '2-3-1-4' },
      { id: 'C', text: '2-1-3-4' },
      { id: 'D', text: '2-1-4-3' },
    ],
    correctAnswer: 'D',
    explanation:
      'Susunan lengkara sané patut inggih punika: Taman Ujung (2) – magenah (1) – ring (4) – Karangasem (3), dadosné 2-1-4-3.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Kruna Pangiket (Tata Basa)',
    difficulty: 'Mudah',
    text: 'Komang Budi gelem tusing masuk ... nyakitang basang.',
    options: [
      { id: 'A', text: 'krana' },
      { id: 'B', text: 'miwah' },
      { id: 'C', text: 'nanging' },
      { id: 'D', text: 'yéning' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna pangiket sané nyinahang jalaran (sebab) inggih punika "krana" (Komang Budi gelem tusing masuk krana nyakitang basang).',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Aksara Bali (Ngwacén)',
    difficulty: 'Sedang',
    text: 'ᬢᬸᬲᬶᬂᬤᬤᬶᬫᬜ᭄ᬘᬶᬂᬗᬂᬕᭀ ᬭᬘᬸᬦ᭄ ᭟ Lengkara punika sesuratan latinné tuah ....',
    options: [
      { id: 'A', text: 'Tusing dadi mancing nganggo racun.' },
      { id: 'B', text: 'Tusing mancing nganggo racun.' },
      { id: 'C', text: 'Tusing dadiman cing nganggo racun.' },
      { id: 'D', text: 'Tusing dadi mancing ngangango rasun.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Aksara Bali ring ajeng kawacén: Tu-sing da-di man-cing ngang-go ra-cun ("Tusing dadi mancing nganggo racun.").',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Aksara Bali (Ngwacén)',
    difficulty: 'Sedang',
    text: 'ᬩᬧᬦᬾ ᬮᬓᬃᬗ᭄ᬭᬾ ᬕᬚᬶᬓᬬᬸ᭟ Lengkara punika sesuratan latinné tuah ....',
    options: [
      { id: 'A', text: 'Bapa lakar ngrégaji kayu.' },
      { id: 'B', text: 'Bapané lakar ngregaji kayu.' },
      { id: 'C', text: 'Bapané lakar ngaregaji kayu.' },
      { id: 'D', text: 'Bapané lakar ngrégaji kayu.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Aksara "ᬩᬧᬦᬾ" kawacén Bapané, "ᬮᬓᬃ" kawacén lakar, "ᬗ᭄ᬭᬾᬕᬚᬶ" nganggén taling (é) kawacén ngrégaji, lan "ᬓᬬᬸ" kawacén kayu.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Sukar',
    text: 'Karesikan palemahan. Sesuratan aksara Baliné tuah ....',
    options: [
      { id: 'A', text: 'ᬭᬓᬸᬲᬶᬓᬦ᭄ᬧᬮᬳᬦ᭄᭟' },
      { id: 'B', text: 'ᬓᬭᬸᬲᬶᬓᬦ᭄ᬧᬮᭂᬫᬳᬦ᭄᭟' },
      { id: 'C', text: 'ᬓᭂᬭᬲᬶᬓᬦ᭄ᬧᬮᭂᬫᬳᬦ᭄᭟' },
      { id: 'D', text: 'ᬓᬭᬸᬲᬶᬓᬦ᭄ᬧᬮᬳᬦ᭄᭟' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sesuratan sané patut inggih punika opsi C (ᬓᭂᬭᬲᬶᬓᬦ᭄ᬧᬮᭂᬫᬳᬦ᭄᭟) sané nganggén pepet ring "ka/ke" lan "le" saha jangkep aksara "ma".',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Aksara Bali (Ngwacén)',
    difficulty: 'Sedang',
    text: 'ᬗᬸᬩᬸᬄ ᬓᭂᬤᬶᬲ᭄ᬤᬤ᭄ᬯ᭟ Lengkara ring ajeng kawacén ....',
    options: [
      { id: 'A', text: 'Ngubuh kedis dadwa.' },
      { id: 'B', text: 'Ngubuh kedis dua.' },
      { id: 'C', text: 'Ngubuh kédis da dua.' },
      { id: 'D', text: 'Ngubuh kedis dadua.' },
    ],
    correctAnswer: 'D',
    explanation:
      'ᬗᬸᬩᬸᬄ (Ngubuh) + ᬓᭂᬤᬶᬲ᭄ (kedis, nganggén pepet) + ᬤᬤ᭄ᬯ (dadua, gantungan suku kembung/wa antuk wangun "ua") kawacén: "Ngubuh kedis dadua."',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Mudah',
    image: imgCapilBali,
    imageAlt: 'Ilustrasi capil anyaman bambu tradisional Bali',
    text: 'Sesuratan bucun capil sané patut tuah ....',
    options: [
      { id: 'A', text: 'ᬩᬸᬘᬸᬦ᭄ᬘᬧᬶᬮ᭄᭟' },
      { id: 'B', text: 'ᬩᬸᬘᬸᬦ᭄ᬚᬧᬶᬮ᭄᭟' },
      { id: 'C', text: 'ᬩᬸᬘᬸᬦ᭄ᬘᬧᬶᬜ᭄᭟' },
      { id: 'D', text: 'ᬩᬸᬘᬸᬦ᭄ᬜᬧᬶᬮ᭄᭟' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna "bucun capil" kasurat antuk aksara ba+suku (bu), ca+suku (cu), na+gantungan ca (n+ca), pa+ulu (pi), la+adeg-adeg (l) inggih punika opsi A: ᬩᬸᬘᬸᬦ᭄ᬘᬧᬶᬮ᭄᭟.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Sukar',
    text: 'Banjar ngaé kranjang. Sesuratan aksara Baliné ....',
    options: [
      { id: 'A', text: 'ᬩᬜ᭄ᬚᬃᬗᬏᬓ᭄ᬭᬜ᭄ᬚᬂ᭟' },
      { id: 'B', text: 'ᬩᬜ᭄ᬚᬃᬏᬓ᭄ᬭᬜ᭄ᬚᬂ᭟' },
      { id: 'C', text: 'ᬩᬜ᭄ᬚᬃᬗᬏᬓ᭄ᬭᬚᬂ᭟' },
      { id: 'D', text: 'ᬩᬚᬃᬗᬏᬓ᭄ᬭᬜ᭄ᬚᬂ᭟' },
    ],
    correctAnswer: 'A',
    explanation:
      'Banjar = ᬩᬜ᭄ᬚᬃ (nya+gantungan ja+surang), ngaé = ᬗᬏ, kranjang = ᬓ᭄ᬭᬜ᭄ᬚᬂ (ka+guwung ra+nya+gantungan ja+cecek). Dadosné opsi A sané pinih patut.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Wangun Lengkara (Tata Basa)',
    difficulty: 'Mudah',
    text: 'Jani (1) – suba (2) – Nyoman Sadia (3) – nganggo (4) – komputer (5) – bisa (6). Sesuratan sané patut tuah ....',
    options: [
      { id: 'A', text: '1,2,3,4,6,5' },
      { id: 'B', text: '2,1,3,6,4,5' },
      { id: 'C', text: '3,1,2,6,4,5' },
      { id: 'D', text: '4,5,3,1,2,6' },
    ],
    correctAnswer: 'C',
    explanation:
      'Susunan lengkara sané patut: Nyoman Sadia (3) – jani (1) – suba (2) – bisa (6) – nganggo (4) – komputer (5), dadosné 3,1,2,6,4,5.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Sukar',
    text: 'Tusing dadi banggi tekén timpal. Sesuratan aksara Baliné tuah ....',
    options: [
      { id: 'A', text: 'ᬢᬸᬲᬶᬂᬤᬤᬶᬩᬂᬕᬶᬢᭂᬓᬾᬦ᭄ᬢᬶᬫ᭄ᬧᬮ᭄᭟' },
      { id: 'B', text: 'ᬢᬸᬲᬤᬕ᭾ᬂᬢᬶᬓᬾᬦ᭄ᬢᬶᬫ᭄ᬧᬮ᭄᭟' },
      { id: 'C', text: 'ᬢᬸᬲᬶᬂᬤ᭄ᬤᬶᬩᬂᬕᬶᬢᭂᬓᬾᬦ᭄ᬢᬶᬫ᭄ᬧᬮ᭄᭟' },
      { id: 'D', text: 'ᬢᬸᬲᬤᬤᬶᬩᬶᬢᬶᬓᬾᬦ᭄ᬢᬶᬫ᭄ᬧᬮ᭄᭟' },
    ],
    correctAnswer: 'A',
    explanation:
      'Tusing = ᬢᬸᬲᬶᬂ, dadi = ᬤᬤᬶ, banggi = ᬩᬂᬕᬶ, tekén = ᬢᭂᬓᬾᬦ᭄, timpal = ᬢᬶᬫ᭄ᬧᬮ᭄. Sane patut inggih punika opsi A.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'Satondén ngajeng patut ngumbah lima. Ngumbah lima raos alusné tuah ....',
    options: [
      { id: 'A', text: 'ngumbah batis' },
      { id: 'B', text: 'mawajik tangan' },
      { id: 'C', text: 'masiram' },
      { id: 'D', text: 'makumur' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna alus saking "ngumbah lima" inggih punika "mawajik tangan" (tangan = basa alus saking lima).',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'Madé majalan ka sekolah. Majalan raos alusné tuah ....',
    options: [
      { id: 'A', text: 'malancaran' },
      { id: 'B', text: 'malinggih' },
      { id: 'C', text: 'mamargi' },
      { id: 'D', text: 'masaré' },
    ],
    correctAnswer: 'C',
    explanation:
      'Raos alus saking kruna "majalan" inggih punika "mamargi".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'Ida malancaran sareng semetoné ka pasisi. Kruna malancaran raos andapné tuah ....',
    options: [
      { id: 'A', text: 'malali' },
      { id: 'B', text: 'majalan' },
      { id: 'C', text: 'mabalih' },
      { id: 'D', text: 'magaé' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna "malancaran" (alus) yéning kabalikang ka basa andap dados "malali".',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'Ida Pedanda marayunan ring paon. Kruna paon sepatutné ....',
    options: [
      { id: 'A', text: 'pamerajan' },
      { id: 'B', text: 'balé daja' },
      { id: 'C', text: 'pawaregan' },
      { id: 'D', text: 'jeroan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Basa alus saking "paon" inggih punika "pawaregan" (ring lengkara: Ida Pedanda marayunan ring pawaregan).',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Sedang',
    text: 'Ia mamaca buku di perpustakaan. Lengkara punika yéning alusang dados ....',
    options: [
      { id: 'A', text: 'Ipun mamaca buku di perpustakaan.' },
      { id: 'B', text: 'Tiang ngwacén buku ring perpustakaan.' },
      { id: 'C', text: 'Ipun ngwacén buku ring perpustakaan.' },
      { id: 'D', text: 'Ia ngwacén buku di perpustakaan.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ia = Ipun (alus madia/sor), mamaca = ngwacén (alus), di = ring (alus). Dadosné: "Ipun ngwacén buku ring perpustakaan."',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Sedang',
    text: 'Madé Surya ningehang munyi. Yéning ibu guru ... raos.',
    options: [
      { id: 'A', text: 'ningehang' },
      { id: 'B', text: 'mirengang' },
      { id: 'C', text: 'ngomongang' },
      { id: 'D', text: 'mabaos' },
    ],
    correctAnswer: 'B',
    explanation:
      'Raos alus singgih saking "ningehang" inggih punika "mirengang".',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Aksara Bali (Ngwacén)',
    difficulty: 'Mudah',
    text: 'Sesuratan latin kruna ᬧᬸᬭᬩ᭄ tuah ....',
    options: [
      { id: 'A', text: 'purab' },
      { id: 'B', text: 'purah' },
      { id: 'C', text: 'pura' },
      { id: 'D', text: 'purak' },
    ],
    correctAnswer: 'A',
    explanation:
      'ᬧᬸ (pu) + ᬭ (ra) + ᬩ᭄ (b antuk adeg-adeg) kawacén "purab".',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'I Gedé Naya mamula entik-entikan di pakarangan umahné. Kruna mamula raos alusné ....',
    options: [
      { id: 'A', text: 'ngalap' },
      { id: 'B', text: 'nandur' },
      { id: 'C', text: 'nyiramin' },
      { id: 'D', text: 'ngabas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna alus saking "mamula" inggih punika "nandur".',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Budaya & Genah Suci Bali',
    difficulty: 'Mudah',
    image: imgTirtaEmpul,
    imageAlt: 'Ilustrasi kolam pancuran suci Pura Tirta Empul di Bali',
    text: 'Pura Tirta Empul magenah ring ....',
    options: [
      { id: 'A', text: 'Kabupatén Badung' },
      { id: 'B', text: 'Kabupatén Gianyar' },
      { id: 'C', text: 'Kabupatén Tabanan' },
      { id: 'D', text: 'Kabupatén Bangli' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pura Tirta Empul magenah ring Désa Manukaya, Kecamatan Tampaksiring, Kabupatén Gianyar.',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Sedang',
    text: 'Sesuratan aksara Bali kruna sregep tuah ....',
    options: [
      { id: 'A', text: 'ᬲ᭄ᬭᭂᬕᭂᬧ᭄᭟' },
      { id: 'B', text: 'ᬲᬭᭂᬕᭂᬧ᭄᭟' },
      { id: 'C', text: 'ᬲ᭄ᬭᬾᬕᬾᬧ᭄᭟' },
      { id: 'D', text: 'ᬲ᭄ᬭᭂᬓᭂᬧ᭄᭟' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna "sregep" nganggén sa+guwung ra+pepet (sre), ga+pepet (ge), lan pa+adeg-adeg (p) inggih punika opsi A: ᬲ᭄ᬭᭂᬕᭂᬧ᭄᭟.',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    image: imgGedangPeken,
    imageAlt: 'Ilustrasi pedagang buah pepaya (gedang) di pasar tradisional Bali',
    text: 'Putu Ayu ... gedang di peken. Yéning alusang kruna meli dados ....',
    options: [
      { id: 'A', text: 'ngadol' },
      { id: 'B', text: 'numbas' },
      { id: 'C', text: 'ngidih' },
      { id: 'D', text: 'ngajeng' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna alus saking "meli" inggih punika "numbas" (yéning ngadol = ngadep/menjual).',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'Aksara Bali (Ngwacén)',
    difficulty: 'Sedang',
    text: 'ᬫᬮᬚᬄ ᬓᬂᬲᭂᬮᭂᬕ᭄ ᭟ Lengkara ring ajeng sesuratan latinné tuah ....',
    options: [
      { id: 'A', text: 'Malajah kang seleg.' },
      { id: 'B', text: 'Malajah mang seleg.' },
      { id: 'C', text: 'Malajah apang seleg.' },
      { id: 'D', text: 'Malajah pang seleg.' },
    ],
    correctAnswer: 'A',
    explanation:
      'ᬫᬮᬚᬄ (Malajah) + ᬓᬂ (kang) + ᬲᭂᬮᭂᬕ᭄ (seleg) kawacén: "Malajah kang seleg."',
  },
  {
    id: 26,
    type: 'pg',
    topic: 'Kruna Pangiket (Tata Basa)',
    difficulty: 'Sedang',
    text: 'Ni Luh Sari suba medaar, ... adinné nu masaré di kamarné. Kruna pangiket sané patut dagingin ring cecek-ceceké tuah ....',
    options: [
      { id: 'A', text: 'krana' },
      { id: 'B', text: 'nanging' },
      { id: 'C', text: 'tur' },
      { id: 'D', text: 'yadiastun' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lengkara punika nyinahang kahanan sané matunggkalikan (Ni Luh Sari suba medaar, adinné nu masaré), dadosné nganggén kruna pangiket "nanging".',
  },
  {
    id: 27,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Sukar',
    text: 'Nyampat di natah sekolah. Sesuratan aksara Baliné tuah ....',
    options: [
      { id: 'A', text: 'ᬜᬫ᭄ᬧᬢ᭄ᬤᬶᬦᬢᬄᬲᭂᬓᭀᬮᬄ᭟' },
      { id: 'B', text: 'ᬦᬫ᭄ᬧᬢ᭄ᬤᬶᬦᬢᬄᬲᭂᬓᭀᬮᬄ᭟' },
      { id: 'C', text: 'ᬜᬫ᭄ᬧᬢ᭄ᬤᬶᬦᬢᬄᬲᭂᬓᭀᬮᬂ᭟' },
      { id: 'D', text: 'ᬜᬫ᭄ᬧᬤ᭄ᬤᬶᬦᬢᬄᬲᭂᬓᭀᬮᬄ᭟' },
    ],
    correctAnswer: 'A',
    explanation:
      'Nyampat (nya+ma+gantungan pa+ta+gantungan da) + di + natah + sekolah (sa+pepet, ka+taling tedung, la+bisah) inggih punika opsi A.',
  },
  {
    id: 28,
    type: 'pg',
    topic: 'Sor Singgih Basa Bali',
    difficulty: 'Mudah',
    text: 'Bapak Kepala Sekolah sedek ... ring ruang guru. Kruna alus singgih sané patut anggén ngisinin cecek-ceceké tuah ....',
    options: [
      { id: 'A', text: 'negak' },
      { id: 'B', text: 'malinggih' },
      { id: 'C', text: 'pules' },
      { id: 'D', text: 'madaar' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna alus singgih saking "negak" (duduk) inggih punika "malinggih".',
  },
  {
    id: 29,
    type: 'pg',
    topic: 'Wangun Lengkara (Tata Basa)',
    difficulty: 'Mudah',
    text: 'ngumbah (1) – limané (2) – I Wayan (3) – antuk (4) – sabun (5). Urutan kruna mangda dados lengkara sané patut tuah ....',
    options: [
      { id: 'A', text: '3-1-2-4-5' },
      { id: 'B', text: '1-2-3-4-5' },
      { id: 'C', text: '3-2-1-4-5' },
      { id: 'D', text: '5-4-3-1-2' },
    ],
    correctAnswer: 'A',
    explanation:
      'Urutan lengkara sané patut: I Wayan (3) – ngumbah (1) – limané (2) – antuk (4) – sabun (5), dadosné 3-1-2-4-5.',
  },
  {
    id: 30,
    type: 'pg',
    topic: 'Aksara Bali (Nyurat)',
    difficulty: 'Sedang',
    image: imgSekarPucuk,
    imageAlt: 'Ilustrasi bunga kembang sepatu merah (sekar pucuk)',
    text: 'Sesuratan aksara Bali kruna sekar pucuk sané patut tuah ....',
    options: [
      { id: 'A', text: 'ᬲᭂᬓᬃᬧᬸᬘᬸᬓ᭄᭟' },
      { id: 'B', text: 'ᬲᭂᬓᬭ᭄ᬧᬸᬘᬸᬓ᭄᭟' },
      { id: 'C', text: 'ᬲᬾᬓᬃᬧᬸᬘᬸᬓ᭄᭟' },
      { id: 'D', text: 'ᬲᭂᬓᬃᬧᬸᬚᬸᬓ᭄᭟' },
    ],
    correctAnswer: 'A',
    explanation:
      'Sekar = ᬲᭂᬓᬃ (sa+pepet, ka+surang), pucuk = ᬧᬸᬘᬸᬓ᭄ (pa+suku, ca+suku, ka+adeg-adeg). Sane patut inggih punika opsi A.',
  },
];
