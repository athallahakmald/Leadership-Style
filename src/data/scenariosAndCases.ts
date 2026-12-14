import {
  CorporateCaseApplication,
  ReferenceItem,
  ReflectionQuestion,
  SimulationScenario,
} from '../types/leadership';

export const CORPORATE_CASE_APPLICATIONS: CorporateCaseApplication[] = [
  {
    id: 'case-1',
    number: 1,
    title: 'Keterlambatan Materi Kampanye Tim Creative',
    division: 'Creative & Brand Production',
    contextAndProblem:
      'Simulasi Pembelajaran: Tim Creative mengalami keterlambatan berulang dalam menyelesaikan paket materi kampanye digital, sementara jadwal tayang berbayar dengan mitra eksternal tidak bisa digeser.',
    leadershipNeed:
      'Dibutuhkan penegasan prioritas dan tolok ukur kualitas yang cepat agar aset utama segera siap tayang tanpa menurunkan standar brand.',
    relevantStyleId: 'pacesetting',
    relevantStyleName: 'Pacesetting Leadership',
    selectionRationale:
      'Pemimpin perlu menetapkan standar hasil minimum yang jelas, memberi contoh template acuan yang cepat ditiru, dan memantau progres secara ketat dalam jangka pendek hingga jadwal tayang aman.',
    alternativeApproachIfChanged:
      'Jika keterlambatan disebabkan anggota tim belum menguasai alur kerja atau alat desain baru, segera beralih ke Coaching Leadership setelah kampanye rilis; jika masalahnya adalah krisis tenggat hitungan jam, terapkan Coercive secara singkat.',
  },
  {
    id: 'case-2',
    number: 2,
    title: 'Penyesuaian Strategi Marketing Akibat Perubahan Pasar',
    division: 'Marketing & Audience Growth',
    contextAndProblem:
      'Simulasi Pembelajaran: Perubahan perilaku audiens membuat strategi promosi konvensional tidak lagi efektif. Tim Marketing perlu mengarahkan ulang kanal dan pesan kampanye mereka.',
    leadershipNeed:
      'Tim membutuhkan kejelasan arah baru dan alasan strategis mengapa perubahan harus dilakukan, namun tetap memerlukan kebebasan berkreasi dalam taktik.',
    relevantStyleId: 'authoritative',
    relevantStyleName: 'Authoritative Leadership',
    selectionRationale:
      'Gaya Authoritative efektif memaparkan visi dan tujuan bisnis yang baru ("Come with me"), menyelaraskan seluruh tim pada metrik keberhasilan, dan memberdayakan spesialis pemasaran merancang eksperimen kanal.',
    alternativeApproachIfChanged:
      'Jika tim Marketing terdiri dari para senior spesialis yang sudah memiliki data riset mendalam, kombinasikan dengan Democratic Leadership untuk merumuskan strategi baru bersama.',
  },
  {
    id: 'case-3',
    number: 3,
    title: 'Kendala Sistem Operasional pada Tim Technology',
    division: 'Technology & Platform Engineering',
    contextAndProblem:
      'Simulasi Pembelajaran: Terjadi gangguan sistem produksi di tengah jam trafik puncak yang menghambat layanan pengguna dan aktivitas operasional bisnis.',
    leadershipNeed:
      'Kecepatan koordinasi, satu komando jelas, dan eksekusi pemulihan terstruktur tanpa perdebatan berkepanjangan.',
    relevantStyleId: 'coercive',
    relevantStyleName: 'Coercive Leadership',
    selectionRationale:
      'Pada kondisi insiden kritis berkecepatan tinggi, instruksi tegas dan terpusat mencegah kepanikan serta memfokuskan seluruh engineer pada prosedur mitigasi yang paling cepat memulihkan layanan.',
    alternativeApproachIfChanged:
      'Begitu sistem pulih dan stabil, hentikan pendekatan Coercive dan gunakan Democratic Leadership dalam rapat post-mortem agar tim terbuka membahas akar masalah tanpa takut disalahkan.',
  },
  {
    id: 'case-4',
    number: 4,
    title: 'Konflik Dua Anggota Tim Akibat Perbedaan Prioritas',
    division: 'Operations & Editorial Support',
    contextAndProblem:
      'Simulasi Pembelajaran: Dua anggota tim kunci terlibat gesekan komunikasi karena masing-masing merasa tugasnya lebih mendesak, sehingga koordinasi harian terhambat dan suasana kerja menegang.',
    leadershipNeed:
      'Pemulihan kepercayaan, penurunan ketegangan emosional, dan fasilitasi dialog agar kedua pihak kembali merasa aman bekerja sama.',
    relevantStyleId: 'affiliative',
    relevantStyleName: 'Affiliative Leadership',
    selectionRationale:
      'Gaya Affiliative memprioritaskan pemulihan relasi interpersonal melalui pendengaran empatik secara terpisah maupun mediasi terstruktur, sehingga konflik personal tidak berubah menjadi hambatan permanen.',
    alternativeApproachIfChanged:
      'Setelah suasana emosional mereda, terapkan Authoritative atau Democratic untuk menyepakati aturan prioritas kerja tertulis agar konflik serupa tidak berulang.',
  },
  {
    id: 'case-5',
    number: 5,
    title: 'Penentuan Prioritas Multi-Proyek dengan Deadline Berdekatan',
    division: 'Project Management & Operations',
    contextAndProblem:
      'Simulasi Pembelajaran: Seorang first-level manager harus mengelola empat proyek berjalan dari beberapa unit bisnis yang semuanya meminta penyelesaian di pekan yang sama.',
    leadershipNeed:
      'Kejelasan kompas prioritas strategis serta komunikasi keputusan yang membuat tim memahami mana proyek yang harus didahulukan dan mana yang perlu dinegosiasikan ulang jadwalnya.',
    relevantStyleId: 'authoritative',
    relevantStyleName: 'Authoritative Leadership',
    selectionRationale:
      'Pemimpin Authoritative menggunakan prioritas dampak bisnis organisasi sebagai acuan tegas dalam menyusun urutan kerja, menjelaskan alasannya kepada tim, lalu memberi ruang penjadwalan taktis.',
    alternativeApproachIfChanged:
      'Jika kapasitas teknis tim sudah sangat matang dan penuh inovasi, libatkan tim melalui Democratic singkat selama 30 menit untuk memvalidasi estimasi beban kerja sebelum mengunci prioritas.',
  },
  {
    id: 'case-6',
    number: 6,
    title: 'Pengembangan Kemampuan Leadership Karyawan Berpotensi Tinggi',
    division: 'Talent Development & Cross-Team Lead',
    contextAndProblem:
      'Simulasi Pembelajaran: Seorang anggota tim berkinerja tinggi disiapkan menjadi supervisor baru, namun masih membutuhkan penguatan kepercayaan diri dalam mengambil keputusan dan memimpin rekan kerja.',
    leadershipNeed:
      'Pendampingan terarah, penugasan menantang yang aman, serta umpan balik reflektif jangka menengah.',
    relevantStyleId: 'coaching',
    relevantStyleName: 'Coaching Leadership',
    selectionRationale:
      'Coaching menghubungkan aspirasi karier individu dengan kesempatan praktik langsung di lapangan, membantu karyawan merefleksikan keputusannya dan membangun kesiapan memimpin.',
    alternativeApproachIfChanged:
      'Jika karyawan tersebut menghadapi tugas yang sama sekali baru dan berisiko tinggi pada klien besar, kombinasikan dengan Authoritative untuk memberi kerangka batasan yang jelas di awal.',
  },
  {
    id: 'case-7',
    number: 7,
    title: 'Proyek Lintas Divisi (Marketing, Creative, Technology, Operations, CorpComm)',
    division: 'Cross-Functional Strategic Initiative',
    contextAndProblem:
      'Simulasi Pembelajaran: Lima divisi dengan kebiasaan kerja, bahasa teknis, dan target KPI berbeda harus berkolaborasi meluncurkan program korporat terpadu.',
    leadershipNeed:
      'Menyatukan beragam perspektif dan keahlian spesialis sekaligus membangun kesepakatan tata kerja lintas tim agar setiap fungsi merasa memiliki proyek ini.',
    relevantStyleId: 'democratic',
    relevantStyleName: 'Democratic Leadership',
    selectionRationale:
      'Gaya Democratic membuka ruang partisipasi wakil dari kelima divisi untuk memetakan ketergantungan kerja, mencegah titik buta teknis, dan menghasilkan alur koordinasi yang disepakati bersama.',
    alternativeApproachIfChanged:
      'Di tahap awal inisiasi, pemimpin sangat disarankan membuka dengan Authoritative untuk menyamakan visi besar proyek sebelum masuk ke sesi Democratic untuk menyusun rencana kerja teknis.',
  },
  {
    id: 'case-8',
    number: 8,
    title: 'Penurunan Motivasi dan Performa Kerja Anggota Tim',
    division: 'Digital Operations & Content Support',
    contextAndProblem:
      'Simulasi Pembelajaran: Seorang anggota tim yang biasanya andal menunjukkan penurunan antusiasme, keterlambatan tugas rutin, dan terlihat menarik diri dari diskusi tim dalam sebulan terakhir.',
    leadershipNeed:
      'Memahami akar penyebab penurunan performa—apakah kelelahan emosional, kebosanan peran, atau hambatan keterampilan—sebelum menentukan intervensi yang tepat.',
    relevantStyleId: 'coaching',
    relevantStyleName: 'Coaching Leadership',
    selectionRationale:
      'Melalui dialog satu lawan satu yang suportif dan reflektif, Coaching membantu pemimpin menggali hambatan karyawan serta merancang penugasan atau pengembangan baru yang kembali memantik maknanya.',
    alternativeApproachIfChanged:
      'Jika dari dialog terungkap karyawan mengalami tekanan pribadi atau kelelahan berat, dahulukan Affiliative untuk pemulihan; jika setelah dibantu tetap gagal memenuhi standar dasar, tegakkan akuntabilitas Authoritative yang terukur.',
  },
];

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: 'sim-1',
    number: 1,
    title: 'Urgent Operational Crisis',
    category: 'Operasional & Krisis Sistem',
    divisionContext: 'Simulasi Pembelajaran · Divisi Technology & Broadcast Operations',
    situationDescription:
      'Layanan platform digital mengalami gangguan mendadak saat acara siaran utama sedang berlangsung. Setiap menit keterlambatan berisiko menurunkan kepercayaan pemirsa dan mitra komersial. Sebagian anggota tim mulai panik dan saling melempar asumsi di ruang koordinasi.',
    options: [
      {
        styleId: 'coercive',
        styleName: 'Coercive Leadership',
        tagline: '"Do what I tell you."',
        isRecommended: true,
        fitLevel: 'Sangat Direkomendasikan',
        analysis:
          'Paling efektif sebagai intervensi jangka sangat pendek untuk menghentikan kepanikan, menetapkan satu garis komando, dan mengeksekusi prosedur pemulihan secara instan.',
      },
      {
        styleId: 'pacesetting',
        styleName: 'Pacesetting Leadership',
        tagline: '"Do as I do, now."',
        isRecommended: false,
        fitLevel: 'Dapat Dikombinasikan',
        analysis:
          'Dapat mendukung jika pemimpin memiliki keahlian teknis langsung dan bekerja berdampingan dengan engineer senior, tetapi tetap perlu ketegasan komando agar pembagian tugas tidak tumpang tindih.',
      },
      {
        styleId: 'democratic',
        styleName: 'Democratic Leadership',
        tagline: '"What do you think?"',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Membuka diskusi konsensus di tengah insiden kritis akan membuang waktu berharga dan memperpanjang durasi gangguan operasional.',
      },
      {
        styleId: 'coaching',
        styleName: 'Coaching Leadership',
        tagline: '"Try this."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Sesi pembelajaran reflektif tidak tepat dilakukan saat krisis berkecepatan tinggi; pembelajaran lebih baik dilakukan pada evaluasi pasca-insiden.',
      },
    ],
    recommendedStyleId: 'coercive',
    recommendedExplanation:
      'Pada situasi darurat operasional dengan tenggat hitungan menit, Coercive Leadership memberikan kejelasan komando instan yang dibutuhkan untuk menstabilkan sistem. Dalam kerangka Goleman (2000), krisis mendesak merupakan salah satu kondisi spesifik di mana gaya Coercive memberikan nilai penyelamatan nyata.',
    misapplicationRisk:
      'Jika terus mempertahankan gaya Coercive setelah sistem pulih, tim akan takut melaporkan potensi risiko di masa depan dan kehilangan inisiatif.',
    complementaryCombination:
      'Segera setelah layanan kembali normal, alihkan pendekatan ke Democratic Leadership untuk rapat evaluasi akar masalah (post-mortem) yang objektif dan Affiliative untuk mengapresiasi kerja keras tim.',
    keyTakeaway:
      'Gunakan Coercive secara presisi dan singkat hanya untuk menstabilkan krisis, bukan sebagai kebiasaan kepemimpinan harian.',
  },
  {
    id: 'sim-2',
    number: 2,
    title: 'Strategic Change',
    category: 'Transformasi Bisnis & Strategi',
    divisionContext: 'Simulasi Pembelajaran · Divisi Marketing & Digital Media',
    situationDescription:
      'Perusahaan memperbarui prioritas bisnis dengan mendorong integrasi kampanye lintas kanal digital. Tim Anda terbiasa bekerja dengan pola lama dan mulai mempertanyakan mengapa cara kerja mereka harus diubah.',
    options: [
      {
        styleId: 'authoritative',
        styleName: 'Authoritative Leadership',
        tagline: '"Come with me."',
        isRecommended: true,
        fitLevel: 'Sangat Direkomendasikan',
        analysis:
          'Memobilisasi tim melalui kejelasan visi dan alasan bisnis ("mengapa perubahan ini penting"), sembari memberi ruang bagi tim menyesuaikan cara eksekusi.',
      },
      {
        styleId: 'democratic',
        styleName: 'Democratic Leadership',
        tagline: '"What do you think?"',
        isRecommended: false,
        fitLevel: 'Dapat Dikombinasikan',
        analysis:
          'Bermanfaat setelah arah visi ditetapkan, untuk menyerap masukan teknis anggota tim mengenai cara paling realistis mengimplementasikan perubahan tersebut.',
      },
      {
        styleId: 'coercive',
        styleName: 'Coercive Leadership',
        tagline: '"Do what I tell you."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Memaksakan perubahan strategis tanpa menjelaskan maknanya akan memicu kepatuhan semu, sinisme, dan resistensi pasif.',
      },
      {
        styleId: 'pacesetting',
        styleName: 'Pacesetting Leadership',
        tagline: '"Do as I do, now."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Menuntut kecepatan tinggi sebelum tim memahami arah baru hanya membuat tim kelelahan mengejar target yang tidak mereka mengerti tujuannya.',
      },
    ],
    recommendedStyleId: 'authoritative',
    recommendedExplanation:
      'Goleman (2000) menekankan bahwa Authoritative Leadership paling efektif saat organisasi membutuhkan arah baru. Pemimpin membantu anggota tim memahami bagaimana pekerjaan harian mereka terhubung pada visi transformasi perusahaan.',
    misapplicationRisk:
      'Mengandalkan perintah sepihak (Coercive) dalam perubahan strategi membuat tim hanya bergerak saat diawasi dan tidak berinisiatif saat situasi di lapangan berubah.',
    complementaryCombination:
      'Mulailah dengan Authoritative untuk membangun kesamaan visi, lalu padukan dengan Democratic untuk merancang alur kerja baru bersama, serta Coaching bagi anggota tim yang membutuhkan keterampilan baru.',
    keyTakeaway:
      'Saat strategi berubah, tim terlebih dahulu membutuhkan kejelasan "mengapa" dan arah tujuan sebelum dituntut mengubah cara kerja.',
  },
  {
    id: 'sim-3',
    number: 3,
    title: 'Team Conflict',
    category: 'Dinamika Tim & Relasi Kerja',
    divisionContext: 'Simulasi Pembelajaran · Divisi Creative & Campaign Operations',
    situationDescription:
      'Dua anggota tim inti yang sama-sama kompeten mengalami konflik berkepanjangan terkait pembagian tanggung jawab dan komunikasi revisi. Anggota tim lain mulai merasa tidak nyaman dalam rapat dan produktivitas kolaborasi menurun.',
    options: [
      {
        styleId: 'affiliative',
        styleName: 'Affiliative Leadership',
        tagline: '"People come first."',
        isRecommended: true,
        fitLevel: 'Sangat Direkomendasikan',
        analysis:
          'Berfokus memulihkan kepercayaan, meredakan ketegangan emosional, dan membuka ruang dialog yang aman agar kedua pihak kembali merasa dihargai.',
      },
      {
        styleId: 'democratic',
        styleName: 'Democratic Leadership',
        tagline: '"What do you think?"',
        isRecommended: false,
        fitLevel: 'Dapat Dikombinasikan',
        analysis:
          'Efektif pada tahap lanjutan setelah emosi mereda untuk menyepakati tata cara koordinasi dan pembagian peran yang adil bagi semua.',
      },
      {
        styleId: 'coercive',
        styleName: 'Coercive Leadership',
        tagline: '"Do what I tell you."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Menghentikan pertikaian secara paksa tanpa mendengar akar kegelisahan berisiko membuat konflik berlanjut secara terselubung.',
      },
      {
        styleId: 'pacesetting',
        styleName: 'Pacesetting Leadership',
        tagline: '"Do as I do, now."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Mengabaikan ketegangan relasi demi terus mendorong target hanya memperbesar kelelahan emosional dan risiko perpecahan tim.',
      },
    ],
    recommendedStyleId: 'affiliative',
    recommendedExplanation:
      'Ketika kepercayaan dan harmoni kerja retak akibat konflik, Affiliative Leadership membantu menurunkan defensivitas melalui empati dan mediasi personal sehingga kolaborasi dapat dipulihkan.',
    misapplicationRisk:
      'Berlarut-larut dalam pendekatan Affiliative tanpa menetapkan batas tanggung jawab yang jelas dapat membuat konflik berulang ketika beban kerja meningkat lagi.',
    complementaryCombination:
      'Gunakan Affiliative untuk memulihkan suasana aman dan mendengarkan kedua belah pihak, lalu kunci kesepakatan alur kerja dengan Authoritative atau Democratic.',
    keyTakeaway:
      'Pulihkan rasa aman dan saling percaya terlebih dahulu dengan Affiliative, lalu perjelas aturan main kerja agar konflik tidak terulang.',
  },
  {
    id: 'sim-4',
    number: 4,
    title: 'Innovation and Collaboration',
    category: 'Inovasi Produk & Lintas Fungsi',
    divisionContext: 'Simulasi Pembelajaran · Kolaborasi Marketing, Creative & Technology',
    situationDescription:
      'Perusahaan ingin mengembangkan format pengalaman digital baru bagi pengguna. Anda memimpin tim lintas fungsi yang terdiri dari spesialis berpengalaman di bidang konten, desain, produk, dan pemasaran, dan Anda membutuhkan gagasan terbaik dari mereka.',
    options: [
      {
        styleId: 'democratic',
        styleName: 'Democratic Leadership',
        tagline: '"What do you think?"',
        isRecommended: true,
        fitLevel: 'Sangat Direkomendasikan',
        analysis:
          'Mengaktifkan kecerdasan kolektif lintas keahlian, meningkatkan rasa memiliki terhadap ide baru, dan mencegah keputusan sepihak yang mengabaikan kendala teknis.',
      },
      {
        styleId: 'authoritative',
        styleName: 'Authoritative Leadership',
        tagline: '"Come with me."',
        isRecommended: false,
        fitLevel: 'Dapat Dikombinasikan',
        analysis:
          'Sangat berguna sebagai pembuka diskusi untuk menetapkan batasan visi pengalaman pengguna dan tujuan bisnis sebelum tim melakukan eksplorasi ide.',
      },
      {
        styleId: 'coercive',
        styleName: 'Coercive Leadership',
        tagline: '"Do what I tell you."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Instruksi kaku memadamkan rasa aman bereksperimen dan membuat para spesialis enggan menyumbangkan gagasan terbaiknya.',
      },
      {
        styleId: 'pacesetting',
        styleName: 'Pacesetting Leadership',
        tagline: '"Do as I do, now."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Menuntut tiruan cepat atas standar pribadi pemimpin justru mempersempit ruang inovasi lintas disiplin.',
      },
    ],
    recommendedStyleId: 'democratic',
    recommendedExplanation:
      'Menurut Goleman (2000), gaya Democratic bersinar ketika pemimpin sendiri membutuhkan masukan segar dan memiliki tim kompeten dengan keahlian beragam yang komitmennya krusial untuk eksekusi.',
    misapplicationRisk:
      'Jika diskusi Democratic dibiarkan tanpa struktur waktu dan kriteria seleksi ide, rapat inovasi bisa berlarut-larut tanpa menghasilkan keputusan eksekusi.',
    complementaryCombination:
      'Buka dengan Authoritative untuk menetapkan sasaran strategis inovasi, fasilitasi eksplorasi dengan Democratic, lalu tetapkan batas waktu keputusan yang jelas.',
    keyTakeaway:
      'Inovasi lintas divisi membutuhkan keterlibatan aktif para ahli melalui Democratic yang dipandu oleh arah strategis yang jelas.',
  },
  {
    id: 'sim-5',
    number: 5,
    title: 'High Performance Target',
    category: 'Eksekusi Target Tinggi Jangka Pendek',
    divisionContext: 'Simulasi Pembelajaran · Tim Senior Technology & Produk Digital',
    situationDescription:
      'Tim Anda beranggotakan para profesional senior yang sangat kompeten dan bermotivasi tinggi. Dalam dua minggu ke depan, tim harus menuntaskan proyek berstandar kualitas sangat tinggi untuk kemitraan strategis perusahaan.',
    options: [
      {
        styleId: 'pacesetting',
        styleName: 'Pacesetting Leadership',
        tagline: '"Do as I do, now."',
        isRecommended: true,
        fitLevel: 'Sangat Direkomendasikan',
        analysis:
          'Tepat untuk jangka pendek bersama tim ahli yang sudah mandiri dan siap mengejar standar keunggulan tinggi serta ritme cepat.',
      },
      {
        styleId: 'authoritative',
        styleName: 'Authoritative Leadership',
        tagline: '"Come with me."',
        isRecommended: false,
        fitLevel: 'Dapat Dikombinasikan',
        analysis:
          'Membantu menjaga agar kecepatan tinggi tim tetap selaras dengan tujuan kemitraan strategis dan tidak terjebak pada perfeksionisme detail minor.',
      },
      {
        styleId: 'affiliative',
        styleName: 'Affiliative Leadership',
        tagline: '"People come first."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Berfokus pada kenyamanan tanpa penegasan standar dan ritme ketat dapat membuat target kualitas tinggi meleset di tenggat sempit.',
      },
      {
        styleId: 'coaching',
        styleName: 'Coaching Leadership',
        tagline: '"Try this."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Dalam sprint dua minggu dengan tim yang sudah sangat ahli, pendekatan dialog pengembangan lambat kurang efisien dibanding eksekusi berstandar tinggi.',
      },
    ],
    recommendedStyleId: 'pacesetting',
    recommendedExplanation:
      'Pacesetting Leadership bekerja paling efektif dalam kondisi spesifik: jangka waktu pendek, target sangat jelas, dan seluruh anggota tim sudah memiliki keahlian serta motivasi diri yang kuat.',
    misapplicationRisk:
      'Mempertahankan ritme Pacesetting tanpa jeda setelah sprint selesai dapat memicu burnout tim serta menurunkan keterbukaan komunikasi.',
    complementaryCombination:
      'Begitu sprint dua minggu berakhir dan target tercapai, segera transisikan gaya ke Affiliative untuk pemulihan dan apresiasi, atau Coaching untuk meninjau pembelajaran tim.',
    keyTakeaway:
      'Pacesetting ibarat mode sprint: ampuh untuk tim senior pada tenggat ketat, tetapi harus diikuti fase pemulihan.',
  },
  {
    id: 'sim-6',
    number: 6,
    title: 'Employee Development',
    category: 'Pengembangan Talenta & Suksesi',
    divisionContext: 'Simulasi Pembelajaran · Pengembangan Calon Pemimpin Tim',
    situationDescription:
      'Seorang anggota tim menunjukkan potensi analitis yang kuat dan aspirasi untuk naik ke peran manajerial, tetapi ia masih sering ragu mengambil keputusan sendiri dan belum percaya diri saat harus mempresentasikan rekomendasi ke divisi lain.',
    options: [
      {
        styleId: 'coaching',
        styleName: 'Coaching Leadership',
        tagline: '"Try this."',
        isRecommended: true,
        fitLevel: 'Sangat Direkomendasikan',
        analysis:
          'Memberikan kesempatan latihan terukur, pertanyaan reflektif untuk mengasah kemandirian berpikir, dan umpan balik pengembangan yang membangun kepercayaan diri.',
      },
      {
        styleId: 'authoritative',
        styleName: 'Authoritative Leadership',
        tagline: '"Come with me."',
        isRecommended: false,
        fitLevel: 'Dapat Dikombinasikan',
        analysis:
          'Membantu karyawan tersebut memahami gambaran besar ekspektasi peran manajerial sebelum ia melatih keterampilan pengambilan keputusan lewat Coaching.',
      },
      {
        styleId: 'coercive',
        styleName: 'Coercive Leadership',
        tagline: '"Do what I tell you."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Memberi instruksi kaku justru memperkuat keraguan diri karyawan dan mencegahnya belajar menimbang keputusan secara mandiri.',
      },
      {
        styleId: 'pacesetting',
        styleName: 'Pacesetting Leadership',
        tagline: '"Do as I do, now."',
        isRecommended: false,
        fitLevel: 'Berisiko Tinggi',
        analysis:
          'Jika pemimpin langsung mengambil alih presentasi atau menuntut kesempurnaan instan tanpa bimbingan, karyawan tidak akan pernah menguasai keterampilan tersebut.',
      },
    ],
    recommendedStyleId: 'coaching',
    recommendedExplanation:
      'Coaching Leadership dirancang tepat untuk membangun kompetensi dan kepercayaan diri jangka panjang dengan menghubungkan tujuan karier individu pada penugasan nyata yang disertai umpan balik reflektif.',
    misapplicationRisk:
      'Jika karyawan tersebut belum menunjukkan kemauan belajar atau berulang kali menghindari tanggung jawab dasar, Coaching perlu disertai kejelasan akuntabilitas kinerja.',
    complementaryCombination:
      'Padukan Coaching dengan Affiliative untuk menjaga rasa aman selama berlatih, serta Authoritative untuk menyelaraskan target pengembangan dengan kebutuhan tim.',
    keyTakeaway:
      'Investasi waktu dalam Coaching hari ini membentuk kemandirian dan kesiapan kader pemimpin di masa depan.',
  },
];

export const REFLECTION_QUESTIONS: ReflectionQuestion[] = [
  {
    id: 'q1',
    number: 1,
    question: 'Gaya kepemimpinan apa yang paling sering saya gunakan?',
    helperPrompt:
      'Identifikasi 1–2 pendekatan yang paling sering muncul dalam keseharian Anda memimpin rapat, memberi instruksi, atau merespons masalah.',
    sampleAnswer:
      'Dalam aktivitas harian, saya paling sering menggunakan Pacesetting dan Authoritative—saya suka memberi arah target yang jelas lalu langsung memberi contoh standar eksekusi cepat.',
  },
  {
    id: 'q2',
    number: 2,
    question: 'Dalam situasi apa gaya tersebut paling efektif?',
    helperPrompt:
      'Sebutkan konteks pekerjaan, karakteristik tim, atau jenis proyek di mana pendekatan utama Anda membuahkan hasil terbaik.',
    sampleAnswer:
      'Pendekatan ini sangat efektif ketika tim saya sedang menghadapi peluncuran kampanye dengan tenggat ketat bersama anggota senior yang sudah memahami standar kualitasnya.',
  },
  {
    id: 'q3',
    number: 3,
    question: 'Dalam situasi apa gaya tersebut justru kurang efektif?',
    helperPrompt:
      'Tinjau ulang momen ketika anggota tim terlihat bingung, pasif, defensif, atau justru kelelahan akibat pendekatan tersebut.',
    sampleAnswer:
      'Saat ada anggota tim baru atau junior yang belum menguasai alur kerja, dorongan Pacesetting yang terlalu cepat justru membuat mereka cemas dan takut bertanya.',
  },
  {
    id: 'q4',
    number: 4,
    question: 'Bagaimana perilaku saya ketika berada dalam tekanan?',
    helperPrompt:
      'Amati perubahan cara bicara, kesabaran, dan kecenderungan kontrol Anda saat tenggat mendesak atau muncul kesalahan operasional.',
    sampleAnswer:
      'Saat tekanan tinggi, saya cenderung mengambil alih pekerjaan anggota tim secara langsung alih-alih memberi arahan singkat, karena merasa akan lebih cepat selesai jika saya kerjakan sendiri.',
  },
  {
    id: 'q5',
    number: 5,
    question: 'Apakah cara komunikasi saya sudah sesuai dengan kebutuhan anggota tim?',
    helperPrompt:
      'Evaluasi apakah setiap anggota tim menerima kejelasan arah, ruang mendengar, dan umpan balik yang proporsional sesuai tingkat kesiapannya.',
    sampleAnswer:
      'Komunikasi saya sudah jelas dalam menyampaikan target, namun saya masih kurang meluangkan waktu untuk mendengarkan kekhawatiran personal dan menggali ide dari anggota yang cenderung pendiam.',
  },
  {
    id: 'q6',
    number: 6,
    question: 'Apa yang perlu saya ubah untuk menjadi pemimpin yang lebih adaptif?',
    helperPrompt:
      'Fokus pada kebiasaan konkret yang ingin Anda kurangi, tahan, atau ubah dalam cara Anda merespons situasi kerja yang berbeda.',
    sampleAnswer:
      'Saya perlu menahan refleks langsung memberi jawaban atau mengambil alih tugas, dan membiasakan diri menilai kesiapan tim sebelum memilih gaya komunikasi.',
  },
  {
    id: 'q7',
    number: 7,
    question: 'Gaya kepemimpinan apa yang perlu lebih saya kembangkan?',
    helperPrompt:
      'Pilih gaya dari model Daniel Goleman yang paling dapat melengkapi repertoar kepemimpinan Anda saat ini.',
    sampleAnswer:
      'Saya perlu mengembangkan gaya Coaching dan Democratic agar anggota tim lebih mandiri mengambil keputusan dan tidak terus bergantung pada instruksi saya.',
  },
];

export const REFERENCES_DATA: ReferenceItem[] = [
  {
    id: 'ref-goleman-2000',
    tier: 'Primary Reference',
    citation: 'Goleman, D. (2000). Leadership That Gets Results.',
    organizationOrJournal: 'Harvard Business Review, March–April 2000',
    year: '2000',
    url: 'https://hbr.org/2000/03/leadership-that-gets-results',
    scopeNote:
      'Sumber primer kerangka Six Leadership Styles (Coercive, Authoritative, Affiliative, Democratic, Pacesetting, Coaching), dampaknya terhadap enam dimensi iklim kerja (flexibility, responsibility, standards, rewards, clarity, commitment), serta prinsip adaptabilitas situasional pemimpin.',
  },
  {
    id: 'ref-binus-2017',
    tier: 'Supporting Reference',
    citation: 'School of Information Systems, BINUS University — 6 Leadership Style.',
    organizationOrJournal: 'BINUS University School of Information Systems',
    year: '2017',
    url: 'https://sis.binus.ac.id/2017/05/05/6-leadership-style/',
    scopeNote:
      'Referensi pendukung berbahasa Indonesia/akademik terapan mengenai ringkasan enam gaya kepemimpinan manajerial beserta situasi penerapan umumnya.',
  },
  {
    id: 'ref-binus-2019',
    tier: 'Supporting Reference',
    citation: 'School of Information Systems, BINUS University — 6 Managerial Leadership Styles.',
    organizationOrJournal: 'BINUS University School of Information Systems',
    year: '2019',
    url: 'https://sis.binus.ac.id/2019/02/12/6-managerial-leadership-styles/',
    scopeNote:
      'Referensi pendukung tambahan terkait konteks penerapan gaya kepemimpinan manajerial pada dinamika tim organisasi modern.',
  },
];
