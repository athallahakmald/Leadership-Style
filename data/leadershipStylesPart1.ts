import {LeadershipStyleArticle} from '@/types/leadership';

export const LEADERSHIP_STYLES_PART_1: LeadershipStyleArticle[] = [
  {
    slug: 'coercive',
    order: 1,
    name: 'Coercive Leadership',
    tagline: '"Do what I tell you."',
    indonesianSubtitle: 'Kepemimpinan Direktif Berbasis Kepatuhan Segera',
    category: 'Stabilisasi & Eksekusi',
    readingTime: '8 menit baca',
    summary:
      'Pendekatan instruksional yang menuntut kepatuhan cepat dan komando tunggal—krusial sebagai intervensi darurat jangka pendek saat krisis operasional, namun berisiko merusak iklim tim bila dipakai harian.',
    keywords: [
      'coercive',
      'krisis',
      'darurat',
      'instruksi tegas',
      'kepatuhan',
      'komando',
      'technology',
      'insiden',
    ],
    theme: {
      textClass: 'text-red-700',
      softBgClass: 'bg-red-50',
      borderClass: 'border-red-200',
      solidBgClass: 'bg-red-700',
    },
    climateImpact: {
      summary: 'Cenderung menurunkan fleksibilitas dan rasa memiliki jika digunakan terus-menerus',
      referenceNote:
        'Dalam kajian Daniel Goleman (2000) di Harvard Business Review, Coercive menjadi gaya dengan dampak paling negatif terhadap dimensi iklim kerja bila diterapkan rutin, namun efektif menyelamatkan kondisi darurat mendesak.',
    },
    introduction: {
      paragraphs: [
        'Coercive Leadership adalah gaya kepemimpinan yang berfokus pada kepatuhan langsung anggota tim terhadap arahan spesifik pemimpin. Dalam kerangka Daniel Goleman, pemimpin memegang kendali penuh atas keputusan dan langkah eksekusi sehingga perdebatan panjang dapat dipangkas saat situasi menuntut kecepatan mutlak.',
        'Meskipun memiliki konotasi keras, pendekatan ini tetap memiliki peran strategis dalam organisasi modern—khususnya sebagai intervensi jangka pendek untuk memutus kebuntuan, menstabilkan kekacauan operasional, atau menegakkan kepatuhan standar kritis.',
      ],
      corePrinciple:
        'Kejelasan komando tunggal dan kecepatan tindakan pada momen berisiko tinggi agar dampak gangguan tidak meluas.',
    },
    characteristics: {
      overview:
        'Pemimpin dengan pendekatan Coercive tampil tegas, terstruktur, dan berorientasi langsung pada perbaikan penyimpangan atau penyelamatan target mendesak.',
      traits: [
        'Memberikan instruksi konkret satu arah mengenai apa yang harus dikerjakan, oleh siapa, dan kapan harus selesai.',
        'Memantau progres eksekusi secara ketat (close monitoring) pada jangka waktu yang sempit.',
        'Memusatkan kendali keputusan untuk mencegah keraguan atau tumpang tindih peran saat darurat.',
        'Mengutamakan stabilitas operasional segera di atas kenyamanan diskusi panjang.',
      ],
      observableBehaviors: [
        'Mengambil alih koordinasi ruang kendali saat terjadi gangguan sistem digital yang berdampak pada layanan pengguna.',
        'Menetapkan protokol wajib terkait kepatuhan regulasi atau standar siaran langsung sebelum jadwal tayang.',
        'Memotong perdebatan yang saling menyalahkan untuk memfokuskan tim pada daftar tindakan korektif prioritas.',
      ],
    },
    communicationStyle: {
      overview:
        'Komunikasi berlangsung singkat, lugas, dan tanpa ambiguitas. Feedback cenderung berfokus pada koreksi penyimpangan secara cepat agar eksekusi tetap berada di jalur aman.',
      principles: [
        'Instruksi disampaikan langsung pada inti tindakan dan batas waktu yang pasti.',
        'Ruang diskusi perbedaan pendapat ditunda sementara hingga kondisi kritis terkendali.',
        'Ekspektasi dinyatakan sebagai standar wajib yang harus dipatuhi seluruh tim.',
      ],
      pullQuotes: [
        {
          context: 'Respons Insiden Sistem Digital',
          quote:
            '"Hentikan dulu seluruh eksperimen fitur. Fokus seluruh squad saat ini adalah pemulihan ke versi stabil dalam 20 menit, dan laporkan statusnya setiap 5 menit."',
        },
        {
          context: 'Penegakan Kepatuhan Materi Tayang',
          quote:
            '"Materi ini belum memenuhi standar legal dan brand guideline. Perbaiki bagian disclaimer sesuai catatan tertulis saya, kirim ulang pukul 15.00."',
        },
        {
          context: 'Penyelamatan Tenggat Kritis',
          quote:
            '"Untuk hari ini, jalankan urutan prioritas yang sudah saya tetapkan. Evaluasi metode kerja kita bahas bersama besok pagi setelah rilis selesai."',
        },
      ],
    },
    problemSolving: {
      overview:
        'Dalam menyelesaikan masalah, pemimpin Coercive mengutamakan kecepatan pemutusan jalur kritis daripada eksplorasi banyak alternatif.',
      approachSteps: [
        'Mengidentifikasi indikator penyimpangan yang paling membahayakan operasional saat itu juga.',
        'Menggali fakta inti langsung dari penanggung jawab teknis tanpa membuka forum perdebatan panjang.',
        'Memilih satu langkah korektif yang paling cepat dan teruji keamanannya.',
        'Mengevaluasi keberhasilan secara objektif berdasarkan pulihnya stabilitas operasional.',
      ],
    },
    decisionMaking: {
      overview:
        'Pengambilan keputusan terpusat pada pemimpin (top-down) demi kecepatan eksekusi ketika keterlambatan keputusan berbiaya tinggi.',
      dimensions: [
        {
          label: 'Penentu Keputusan',
          detail: 'Sepenuhnya berada di tangan pemimpin selama fase krisis berlangsung.',
        },
        {
          label: 'Keterlibatan Tim',
          detail: 'Terbatas pada penyampaian fakta lapangan dan eksekusi cepat instruksi.',
        },
        {
          label: 'Kecepatan & Risiko',
          detail: 'Sangat cepat untuk meredam kerugian jangka pendek, namun berisiko menurunkan rasa memiliki bila berlarut-larut.',
        },
        {
          label: 'Transisi Delegasi',
          detail: 'Wajib segera mengembalikan ruang keputusan rutin kepada tim begitu situasi kembali stabil.',
        },
      ],
    },
    teamMotivation: {
      overview:
        'Coercive bukan pendekatan untuk membangun motivasi jangka panjang. Efektivitasnya terbatas pada penciptaan rasa aman melalui kejelasan batas saat situasi kacau.',
      nuanceNote:
        'Setiap anggota tim memiliki kebutuhan motivasi yang berbeda. Ketika ketegasan jangka pendek terpaksa digunakan, pemimpin tetap harus menjaga martabat pribadi anggota tim.',
      practices: [
        'Menjelaskan secara singkat alasan bisnis mendesak di balik instruksi keras tersebut setelah fase darurat mereda.',
        'Memberikan pengakuan tulus atas ketangguhan dan kedisiplinan tim setelah krisis berhasil dilewati.',
        'Segera membuka ruang evaluasi dua arah agar tim merasa tetap didengar.',
      ],
    },
    lessSuitableSituations: [
      {
        title: 'Proyek Kreatif, Inovasi & Kolaborasi Lintas Divisi',
        description:
          'Pekerjaan pengembangan konsep kampanye baru atau produk digital membutuhkan rasa aman untuk bereksperimen.',
        risk: 'Instruksi satu arah mematikan inisiatif orisinal dan membuat anggota tim bersikap pasif menunggu perintah.',
        alternative: 'Gunakan Democratic Leadership atau Authoritative Leadership.',
      },
      {
        title: 'Memimpin Tenaga Ahli Senior yang Mandiri',
        description:
          'Anggota tim senior telah memiliki kompetensi teknis matang dan terbiasa mengambil keputusan profesional.',
        risk: 'Pengawasan mikro dianggap sebagai ketidakpercayaan, memicu resistensi halus dan potensi turnover talenta.',
        alternative: 'Gunakan Authoritative Leadership atau Pacesetting secara terukur.',
      },
    ],
    underPressure: {
      disclaimer:
        'Pola berikut menggambarkan kemungkinan perubahan perilaku yang sering muncul ketika tekanan memuncak, bukan kepastian sifat setiap pemimpin.',
      potentialShifts: [
        'Meningkatnya kecenderungan menaikkan nada bicara dan menganggap pertanyaan klarifikasi tim sebagai bentuk penolakan.',
        'Pengambilan keputusan tergesa-gesa tanpa memverifikasi fakta lapangan yang utuh.',
        'Kerusakan kepercayaan jangka panjang yang membuat anggota tim takut melaporkan kendala sejak dini.',
      ],
      selfRegulation: [
        'Terapkan jeda sadar sebelum merespons kegagalan teknis agar ketegasan tetap profesional, bukan reaktif secara emosional.',
        'Pisahkan kritik terhadap proses atau hasil kerja dari serangan terhadap karakter pribadi anggota tim.',
        'Tetapkan batas waktu yang jelas kapan mode komando darurat berakhir dan beralih ke gaya kolaboratif.',
      ],
    },
    strengthsAndWeaknesses: {
      strengths: [
        'Menghasilkan kejelasan arah instan di tengah kekacauan operasional.',
        'Mampu menghentikan pelanggaran kepatuhan atau kerugian bisnis dalam waktu sangat singkat.',
        'Memberi struktur tegas bagi tim yang benar-benar kehilangan arah awal.',
      ],
      weaknesses: [
        'Merusak fleksibilitas, kreativitas, dan rasa memiliki tim jika dijadikan kebiasaan harian.',
        'Membuat tim bergantung penuh pada perintah atasan dan enggan berinisiatif.',
        'Meningkatkan risiko budaya diam (fear-based silence) saat muncul potensi masalah baru.',
      ],
    },
    developmentOpportunities: {
      overview:
        'Nilai gaya Coercive justru terletak pada ketepatan dosis dan kemampuannya menjadi titik awal penyelamatan sebelum bertransisi ke gaya lain.',
      opportunities: [
        'Menggunakan ketegasan awal secara singkat untuk memulihkan disiplin operasional pada unit yang mengalami penurunan standar drastis.',
        'Melatih kemampuan komunikasi tegas yang tetap tenang dan menghormati martabat anggota tim.',
      ],
      styleCombinations:
        'Padukan Coercive singkat saat krisis dengan Democratic Leadership untuk rapat evaluasi akar masalah (post-mortem) keesokan harinya, serta Affiliative untuk memulihkan moral tim.',
    },
    corporateCaseStudy: {
      title: 'Pemulihan Gangguan Sistem Platform Digital pada Jam Tayang Utama',
      divisionContext: 'Divisi Technology & Operations',
      illustrationNote:
        'Ilustrasi pembelajaran (simulasi skenario korporat media & teknologi, bukan peristiwa aktual perusahaan).',
      situation:
        'Menjelang siaran program unggulan, lonjakan trafik memicu kegagalan sistem otentikasi pengguna. Keterlambatan respons lebih dari 15 menit berisiko mengganggu pengalaman pemirsa dan mitra komersial.',
      leadershipApplication: [
        'Manager Technology menghentikan diskusi yang saling menyalahkan dan menetapkan satu titik fokus pemulihan layanan otentikasi.',
        'Dua engineer senior diarahkan melakukan isolasi cache, sementara satu engineer menyiapkan jalur failover dengan laporan status tiap lima menit.',
        'Setelah layanan kembali normal, manager menutup mode komando dan menjadwalkan diskusi pembelajaran berbasis fakta keesokan paginya.',
      ],
      outcomeAndReflection:
        'Layanan pulih dalam batas waktu kritis. Ketegasan singkat berhasil menyelamatkan operasional tanpa meninggalkan trauma berkepanjangan karena pemimpin segera beralih ke dialog terbuka pasca-insiden.',
    },
    keyTakeaways: [
      'Coercive efektif hanya sebagai alat stabilisasi darurat jangka pendek, bukan gaya kepemimpinan sehari-hari.',
      'Ketegasan harus diarahkan pada penyelamatan proses dan standar, bukan merendahkan pribadi anggota tim.',
      'Pemimpin adaptif tahu kapan harus segera keluar dari mode Coercive menuju Authoritative, Democratic, atau Affiliative.',
    ],
    comparisonRow: {
      mainFocus: 'Kepatuhan cepat dan pengendalian krisis mendesak',
      characteristics: 'Direktif, tegas, pengawasan ketat, instruksi terperinci',
      communicationStyle: 'Satu arah, ringkas, berorientasi perintah dan koreksi',
      decisionMaking: 'Terpusat penuh pada pemimpin (top-down cepat)',
      teamMotivation: 'Kejelasan batas saat kacau (tidak efektif memotivasi jangka panjang)',
      idealSituation: 'Krisis sistem operasional, kepatuhan darurat, pemulihan ketertiban cepat',
      potentialRisk: 'Menurunkan rasa memiliki, inisiatif, dan keterbukaan tim',
    },
    relatedSlugs: ['authoritative', 'pacesetting', 'democratic'],
    sources: [
      {
        label: 'Goleman, D. (2000). Leadership That Gets Results — Harvard Business Review',
        url: 'https://hbr.org/2000/03/leadership-that-gets-results',
      },
      {
        label: 'BINUS University (2017) — 6 Leadership Style',
        url: 'https://sis.binus.ac.id/2017/05/05/6-leadership-style/',
      },
      {
        label: 'BINUS University (2019) — 6 Managerial Leadership Styles',
        url: 'https://sis.binus.ac.id/2019/02/12/6-managerial-leadership-styles/',
      },
    ],
  },
  {
    slug: 'authoritative',
    order: 2,
    name: 'Authoritative Leadership',
    tagline: '"Come with me."',
    indonesianSubtitle: 'Kepemimpinan Visioner dan Penentu Arah Strategis',
    category: 'Visi & Arah Strategis',
    readingTime: '9 menit baca',
    summary:
      'Memobilisasi tim melalui visi bersama yang jelas—menjelaskan "mengapa" sebuah tujuan penting sembari memberi kebebasan cara eksekusi bagi anggota tim.',
    keywords: [
      'authoritative',
      'visioner',
      'visi',
      'strategi',
      'perubahan',
      'marketing',
      'prioritas',
      'autocratic',
    ],
    theme: {
      textClass: 'text-blue-700',
      softBgClass: 'bg-blue-50',
      borderClass: 'border-blue-200',
      solidBgClass: 'bg-blue-700',
    },
    climateImpact: {
      summary: 'Memberikan dampak paling positif terhadap iklim kerja organisasi',
      referenceNote:
        'Dalam riset Daniel Goleman (2000), gaya Authoritative menunjukkan korelasi paling positif terhadap seluruh aspek iklim kerja—terutama kejelasan tujuan, tanggung jawab, dan komitmen visi.',
    },
    introduction: {
      paragraphs: [
        'Authoritative Leadership—sering pula disebut kepemimpinan visioner—adalah pendekatan yang menyatukan anggota tim di balik tujuan jangka panjang yang bermakna. Pemimpin merumuskan ke mana organisasi bergerak dan mengapa hal itu penting bagi pemangku kepentingan maupun tim sendiri.',
        'Berbekal kejelasan visi dan standar hasil tersebut, pemimpin Authoritative memberi kepercayaan kepada tim untuk menentukan cara terbaik mencapainya, bereksperimen, serta mengambil risiko terukur.',
      ],
      corePrinciple:
        'Keselarasan makna (alignment of purpose): orang bekerja dengan komitmen tinggi ketika memahami kontribusi tugas hariannya terhadap gambaran besar perusahaan.',
      clarificationNote:
        'Perbedaan Penting — Authoritative vs. Autocratic Leadership: Authoritative dalam model Goleman BUKAN kepemimpinan otoriter/autokratis yang memaksakan keputusan sepihak secara kaku. Pemimpin Authoritative bersikap tegas pada arah tujuan ("Come with me"), namun terbuka dan memberdayakan tim dalam merancang metode eksekusinya.',
    },
    characteristics: {
      overview:
        'Pemimpin Authoritative memancarkan kejelasan arah, antusiasme strategis, dan konsistensi menghubungkan aktivitas operasional dengan tujuan bisnis.',
      traits: [
        'Mampu menerjemahkan strategi perusahaan yang kompleks menjadi narasi kerja yang mudah dipahami tim.',
        'Berfokus pada hasil akhir (outcome) dan makna tujuan ketimbang mengatur langkah mikro setiap hari.',
        'Mendorong inisiatif dan kreativitas selama tetap berada di koridor visi bersama.',
        'Menyeimbangkan ketegasan standar bisnis dengan penghargaan atas otonomi profesional tim.',
      ],
      observableBehaviors: [
        'Mengawali rapat perencanaan kuartalan tim Marketing dengan memaparkan pergeseran perilaku audiens sebelum membahas daftar kampanye.',
        'Menyelaraskan tim Creative, Technology, dan Operations lewat satu peta pengalaman pengguna bersama.',
        'Mengingatkan kembali dampak nyata pekerjaan tim terhadap pengguna saat menghadapi proyek panjang.',
      ],
    },
    communicationStyle: {
      overview:
        'Gaya komunikasinya persuasif, kontekstual, dan selalu mengaitkan instruksi maupun umpan balik dengan tujuan besar yang ingin dicapai bersama.',
      principles: [
        'Selalu menyertakan konteks "mengapa" sebelum masuk ke detail tugas "apa" dan "kapan".',
        'Feedback positif dan korektif dikaitkan pada dampaknya terhadap visi dan pengalaman pelanggan.',
        'Terbuka mendengarkan usulan cara kerja baru dari tim pelaksana.',
      ],
      pullQuotes: [
        {
          context: 'Penyelarasan Strategi Kampanye',
          quote:
            '"Fokus kita kuartal ini adalah meningkatkan retensi audiens muda sebesar 15%. Saya serahkan kepada kalian untuk merancang format kontennya, dan mari tinjau konsep awalnya Kamis ini."',
        },
        {
          context: 'Koordinasi Lintas Divisi',
          quote:
            '"Setiap divisi memiliki tantangan teknis berbeda, tetapi pengguna hanya merasakan satu pengalaman utuh. Mari pastikan seluruh keputusan desain dan sistem mengarah pada kemudahan tersebut."',
        },
        {
          context: 'Feedback Kontekstual',
          quote:
            '"Visual ini sudah sangat kuat, namun pesan utamanya belum menonjolkan nilai program kita. Bagaimana jika headline-nya disesuaikan agar selaras dengan positioning brand?"',
        },
      ],
    },
    problemSolving: {
      overview:
        'Masalah dibaca sebagai deviasi dari tujuan strategis atau pengalaman pelanggan, sehingga solusinya dirancang untuk memulihkan keselarasan arah.',
      approachSteps: [
        'Meninjau kembali tujuan utama proyek dan dampak masalah terhadap audiens atau mitra bisnis.',
        'Mengumpulkan data pasar dan masukan lintas divisi untuk melihat konteks menyeluruh.',
        'Memberi ruang bagi tim mengusulkan alternatif metode perbaikan yang selaras dengan visi.',
        'Mengevaluasi solusi berdasarkan tercapainya hasil bisnis dan tumbuhnya kepemilikan tim.',
      ],
    },
    decisionMaking: {
      overview:
        'Keputusan strategis dan batas kriteria keberhasilan dipegang oleh pemimpin, sementara keputusan teknis harian didelegasikan kepada tim.',
      dimensions: [
        {
          label: 'Penentu Keputusan',
          detail: 'Pemimpin mengunci arah visi dan prioritas utama; tim menentukan cara eksekusi.',
        },
        {
          label: 'Keterlibatan Tim',
          detail: 'Tinggi pada perumusan metode kerja, inovasi taktis, dan penjadwalan lapangan.',
        },
        {
          label: 'Kecepatan Keputusan',
          detail: 'Sedang hingga cepat karena visi menjadi kompas penyaring berbagai opsi.',
        },
        {
          label: 'Pertimbangan Risiko',
          detail: 'Menjaga keseimbangan antara ruang inovasi tim dengan batas anggaran serta reputasi brand.',
        },
      ],
    },
    teamMotivation: {
      overview:
        'Motivasi tumbuh melalui pemahaman bahwa pekerjaan harian memiliki arti nyata dan anggota tim dipercaya merancang kontribusi terbaiknya.',
      nuanceNote:
        'Meskipun sangat kuat bagi karyawan yang menghargai otonomi dan makna kerja, anggota tim yang masih membutuhkan kepastian teknis tetap perlu rambu praktis yang jelas.',
      practices: [
        'Menghubungkan pencapaian individu secara langsung dengan kemajuan misi organisasi.',
        'Memberi ruang bereksperimen dalam batas aman sebagai bentuk kepercayaan profesional.',
        'Merayakan tonggak pencapaian strategis agar energi tim terjaga sepanjang proyek.',
      ],
    },
    lessSuitableSituations: [
      {
        title: 'Memimpin Tim Pakar yang Jauh Lebih Berpengalaman dari Pemimpin',
        description:
          'Ketika anggota tim memiliki penguasaan domain lebih dalam dibanding manajer yang baru memimpin unit tersebut.',
        risk: 'Memaksakan visi pribadi tanpa menyerap keahlian mereka dapat dianggap kurang kredibel dan memicu skeptisisme.',
        alternative: 'Gunakan Democratic Leadership untuk memanfaatkan kebijaksanaan kolektif tim.',
      },
      {
        title: 'Situasi Krisis Darurat Hitungan Menit',
        description:
          'Insiden sistem mendadak di mana tidak ada waktu menjelaskan gambaran besar strategis.',
        risk: 'Penjelasan panjang memperlambat respons teknis penyelamatan.',
        alternative: 'Gunakan Coercive Leadership secara singkat hingga situasi stabil.',
      },
    ],
    underPressure: {
      disclaimer:
        'Respons di bawah tekanan menggambarkan kemungkinan risiko perilaku, bukan kepastian mutlak pada setiap individu.',
      potentialShifts: [
        'Terus mengulang narasi visi besar tanpa menjawab hambatan operasional konkret yang dihadapi tim.',
        'Menjadi kurang sabar terhadap anggota tim yang memerlukan panduan teknis lebih rinci.',
        'Terlalu yakin pada asumsi visi pribadi sehingga mengabaikan sinyal peringatan keterbatasan kapasitas tim.',
      ],
      selfRegulation: [
        'Uji kelayakan visi secara berkala melalui dialog jujur tentang beban kerja, anggaran, dan jadwal nyata.',
        'Dengarkan koreksi data teknis dari lapangan meskipun berbeda dari rencana awal.',
        'Seimbangkan inspirasi strategis dengan penyusunan prioritas kerja yang realistis.',
      ],
    },
    strengthsAndWeaknesses: {
      strengths: [
        'Meningkatkan kejelasan tujuan dan komitmen jangka panjang di seluruh lini tim.',
        'Mendorong kemandirian serta inovasi tanpa mengorbankan keselarasan arah.',
        'Sangat ampuh menyatukan berbagai fungsi bisnis yang memiliki prioritas berbeda.',
      ],
      weaknesses: [
        'Tidak efektif jika pemimpin tidak menguasai konteks bisnis atau kehilangan kredibilitas.',
        'Dapat terasa terlalu konseptual jika tidak diterjemahkan menjadi tolok ukur konkret.',
        'Kurang memadai untuk membimbing karyawan pemula langkah demi langkah.',
      ],
    },
    developmentOpportunities: {
      overview:
        'Peluang terbesar gaya Authoritative muncul saat perusahaan memasuki fase perubahan arah bisnis atau kolaborasi lintas fungsi.',
      opportunities: [
        'Memimpin transformasi model kerja baru di unit media, digital, atau pemasaran.',
        'Menentukan prioritas di tengah tumpukan proyek lintas unit bisnis dengan jadwal berdekatan.',
      ],
      styleCombinations:
        'Gunakan Authoritative sebagai payung visi, padukan dengan Democratic untuk merumuskan taktik bersama, dan gunakan Coaching untuk membangun kompetensi individu.',
    },
    corporateCaseStudy: {
      title: 'Penyesuaian Strategi Pemasaran Menghadapi Perubahan Perilaku Audiens Digital',
      divisionContext: 'Divisi Marketing & Digital Audience Growth',
      illustrationNote:
        'Ilustrasi pembelajaran (simulasi skenario korporat media & teknologi, bukan peristiwa aktual perusahaan).',
      situation:
        'Performa kampanye konvensional tim Marketing menurun dua bulan beruntun akibat pergeseran konsumsi audiens ke format konten interaktif berdurasi pendek.',
      leadershipApplication: [
        'Manager Marketing memaparkan data pergeseran pasar dan menetapkan visi baru kampanye 90 hari ke depan.',
        'Alih-alih mendikte setiap desain iklan, manager memberi kebebasan bagi tim konten dan media buying merancang dua format uji coba.',
        'Manager menetapkan rambu batas anggaran, brand guideline, dan metrik keberhasilan yang ditinjau setiap dua minggu.',
      ],
      outcomeAndReflection:
        'Tim menjadi lebih proaktif bereksperimen karena memahami alasan perubahan strategi dan dipercaya menentukan metode eksekusi.',
    },
    keyTakeaways: [
      'Authoritative berbeda dari Autocratic: tegas pada tujuan akhir, namun fleksibel pada cara mencapainya.',
      'Menjelaskan "mengapa" menciptakan komitmen jauh lebih kuat dibanding sekadar memberi daftar perintah.',
      'Di tengah tekanan target, visi tetap harus ditopang oleh perhitungan kapasitas tim yang realistis.',
    ],
    comparisonRow: {
      mainFocus: 'Visi bersama, arah strategis, dan makna pekerjaan',
      characteristics: 'Visioner, persuasif, fokus pada tujuan akhir, memberi otonomi cara kerja',
      communicationStyle: 'Inspiratif, menekankan alasan strategis ("why"), terbuka pada ide taktis',
      decisionMaking: 'Arah utama oleh pemimpin; eksekusi teknis diberdayakan ke tim',
      teamMotivation: 'Keterhubungan dengan misi besar dan kepercayaan otonomi profesional',
      idealSituation: 'Perubahan arah bisnis, penyelarasan visi baru, proyek lintas fungsi',
      potentialRisk: 'Terlalu abstrak bila mengabaikan beban kerja nyata atau keahlian tim senior',
    },
    relatedSlugs: ['democratic', 'coaching', 'affiliative'],
    sources: [
      {
        label: 'Goleman, D. (2000). Leadership That Gets Results — Harvard Business Review',
        url: 'https://hbr.org/2000/03/leadership-that-gets-results',
      },
      {
        label: 'BINUS University (2017) — 6 Leadership Style',
        url: 'https://sis.binus.ac.id/2017/05/05/6-leadership-style/',
      },
      {
        label: 'BINUS University (2019) — 6 Managerial Leadership Styles',
        url: 'https://sis.binus.ac.id/2019/02/12/6-managerial-leadership-styles/',
      },
    ],
  },
  {
    slug: 'affiliative',
    order: 3,
    name: 'Affiliative Leadership',
    tagline: '"People come first."',
    indonesianSubtitle: 'Kepemimpinan Berorientasi Harmoni dan Keterikatan Tim',
    category: 'Kolaborasi & Harmoni',
    readingTime: '8 menit baca',
    summary:
      'Membangun ikatan emosional, rasa aman psikologis, dan keharmonisan—sangat efektif memulihkan kepercayaan tim pasca-krisis atau meredakan konflik internal.',
    keywords: [
      'affiliative',
      'harmoni',
      'empati',
      'konflik',
      'kepercayaan',
      'relasi',
      'motivasi',
      'burnout',
    ],
    theme: {
      textClass: 'text-teal-700',
      softBgClass: 'bg-teal-50',
      borderClass: 'border-teal-200',
      solidBgClass: 'bg-teal-700',
    },
    climateImpact: {
      summary: 'Berdampak positif kuat pada komunikasi, kepercayaan, dan fleksibilitas tim',
      referenceNote:
        'Menurut Daniel Goleman (2000), gaya Affiliative memperkuat loyalitas dan kelancaran komunikasi, namun paling efektif bila dipadukan dengan gaya lain agar standar kinerja tetap terjaga.',
    },
    introduction: {
      paragraphs: [
        'Affiliative Leadership adalah pendekatan kepemimpinan yang menempatkan hubungan antarmanusia dan kesehatan emosional tim di garis depan. Pemimpin meyakini bahwa tim yang saling percaya dan merasa dihargai secara tulus akan berkolaborasi jauh lebih tangguh.',
        'Gaya ini tidak sekadar bersikap ramah; ia merupakan strategi sadar untuk menciptakan rasa aman psikologis, memulihkan tim yang kelelahan, dan menyambung kembali kepercayaan yang retak akibat tekanan kerja.',
      ],
      corePrinciple:
        'Ikatan emosional dan rasa saling percaya (emotional bonding) merupakan fondasi keberlanjutan kerja sama tim.',
    },
    characteristics: {
      overview:
        'Pemimpin Affiliative hangat, mudah didekati, peka terhadap dinamika suasana hati tim, dan konsisten mengapresiasi kontribusi personal.',
      traits: [
        'Mendahulukan pemahaman kondisi manusia sebelum menuntut akselerasi tugas baru.',
        'Menciptakan ruang komunikasi yang aman tanpa rasa takut dihakimi.',
        'Aktif merangkul anggota tim melalui interaksi personal dan apresiasi yang spesifik.',
        'Menghindari pengawasan kaku untuk menjaga kenyamanan ritme kerja.',
      ],
      observableBehaviors: [
        'Melakukan check-in empat mata secara tulus setelah tim menuntaskan pekan produksi berintensitas tinggi.',
        'Memfasilitasi dialog mediasi yang tenang saat dua anggota tim mengalami salah paham prioritas.',
        'Memberikan pujian tulus atas sikap saling bantu antaranggota di forum tim.',
      ],
    },
    communicationStyle: {
      overview:
        'Komunikasi berlangsung hangat, penuh empati, dan terbuka. Pemimpin sangat kuat dalam memberi pengakuan positif, meski kadang perlu melatih ketegasan saat menyampaikan kritik.',
      principles: [
        'Mendengarkan tidak hanya fakta pekerjaan, tetapi juga kekhawatiran dan beban psikologis anggota tim.',
        'Menyampaikan apresiasi spesifik secara personal maupun terbuka.',
        'Meredakan ketegangan perbedaan pendapat dengan menonjolkan niat baik bersama.',
      ],
      pullQuotes: [
        {
          context: 'Pemulihan Pascabeban Kerja Berat',
          quote:
            '"Dua minggu terakhir jadwal peluncuran sangat padat. Terima kasih atas daya tahan kalian semua. Hari ini kita tata ulang ritme kerja agar energi tim kembali pulih."',
        },
        {
          context: 'Mediasi Konflik Antar-Anggota',
          quote:
            '"Saya tahu kalian berdua sama-sama ingin proyek ini sukses. Mari kita dengarkan perspektif masing-masing dengan tenang supaya kolaborasi kita kembali nyaman."',
        },
        {
          context: 'Apresiasi Tulus',
          quote:
            '"Saya sangat menghargai kesediaan kamu membantu rekan divisi lain kemarin di tengah tugasmu sendiri. Kepedulian seperti itu menjaga kekuatan tim kita."',
        },
      ],
    },
    problemSolving: {
      overview:
        'Peka mendeteksi masalah yang bersumber dari kelelahan, turunnya moral, atau friksi antarindividu, lalu menyelesaikannya lewat dialog pemulihan relasi.',
      approachSteps: [
        'Mengamati perubahan dinamika komunikasi atau penarikan diri anggota tim.',
        'Menggali perspektif masing-masing pihak melalui percakapan empat mata yang aman.',
        'Memfasilitasi kesepakatan tata cara kerja sama yang mengurangi gesekan emosional.',
        'Memantau pulihnya kenyamanan kolaborasi tim pada pekan berikutnya.',
      ],
    },
    decisionMaking: {
      overview:
        'Pengambilan keputusan mempertimbangkan dampak sosial, kesiapan mental tim, dan penerimaan bersama.',
      dimensions: [
        {
          label: 'Penentu Keputusan',
          detail: 'Pemimpin mengutamakan keputusan yang menjaga kohesi dan kenyamanan kerja tim.',
        },
        {
          label: 'Keterlibatan Tim',
          detail: 'Tinggi dalam menyerap aspirasi kesejahteraan dan pola kerja harian.',
        },
        {
          label: 'Kecepatan Keputusan',
          detail: 'Sedang; berisiko melambat saat berhadapan dengan keputusan yang tidak populer.',
        },
        {
          label: 'Pertimbangan Risiko',
          detail: 'Perlu mewaspadai kecenderungan menunda teguran kinerja demi menghindari ketidaknyamanan.',
        },
      ],
    },
    teamMotivation: {
      overview:
        'Motivasi dibangun dengan membuat setiap orang merasa diterima sebagai manusia utuh dan menjadi bagian dari tim yang saling menjaga.',
      nuanceNote:
        'Anggota tim yang berorientasi relasi sangat terpacu oleh kehangatan Affiliative, sedangkan karyawan yang berorientasi kompetisi atau target tetap membutuhkan tolok ukur prestasi yang jelas.',
      practices: [
        'Memberikan pujian spesifik atas kontribusi dan sikap kolaboratif, bukan sekadar angka akhir.',
        'Menunjukkan kepedulian nyata pada keseimbangan kerja tim setelah masa lembur.',
        'Menjaga kerahasiaan keluhan personal untuk memelihara kepercayaan penuh.',
      ],
    },
    lessSuitableSituations: [
      {
        title: 'Menangani Kinerja Buruk yang Berulang',
        description:
          'Anggota tim berulang kali gagal memenuhi standar dasar pekerjaan meskipun telah diberi kesempatan.',
        risk: 'Pujian berlebihan atau keengganan memberi kritik tegas membuat masalah berlarut-larut dan memicu rasa tidak adil bagi anggota berkinerja tinggi.',
        alternative: 'Padukan dengan Authoritative Leadership untuk menegaskan standar akuntabilitas.',
      },
      {
        title: 'Kondisi Krisis yang Menuntut Keputusan Cepat dan Tegas',
        description:
          'Insiden mendesak yang memerlukan pembagian instruksi jelas dalam hitungan menit.',
        risk: 'Terlalu fokus menjaga kenyamanan semua orang menunda tindakan penyelamatan.',
        alternative: 'Gunakan Coercive atau Authoritative Leadership terlebih dahulu.',
      },
    ],
    underPressure: {
      disclaimer:
        'Pola berikut adalah kemungkinan respons di bawah tekanan kerja, bukan kepastian perilaku setiap individu.',
      potentialShifts: [
        'Menghindari pembicaraan korektif yang sulit sehingga masalah kinerja dibiarkan tanpa kejelasan.',
        'Mengambil alih beban tugas tim secara berlebihan demi melindungi tim hingga pemimpin kelelahan.',
        'Menyampaikan kritik terlalu samar sehingga penerima pesan tidak sadar ada perbaikan mendesak.',
      ],
      selfRegulation: [
        'Ingatkan diri bahwa umpan balik yang jujur dan jelas merupakan bentuk kepedulian profesional jangka panjang.',
        'Pisahkan empati terhadap kondisi seseorang dari ketegasan terhadap standar mutu kerja.',
        'Gunakan data kerja objektif sebagai pijakan diskusi sulit agar tetap adil dan tenang.',
      ],
    },
    strengthsAndWeaknesses: {
      strengths: [
        'Membangun kepercayaan, loyalitas, dan rasa aman psikologis secara cepat.',
        'Sangat efektif meredakan konflik internal dan menyembuhkan kelelahan emosional tim.',
        'Mendorong keterbukaan komunikasi dan kerja sama lintas peran.',
      ],
      weaknesses: [
        'Jika berdiri sendiri tanpa gaya pengarah kinerja, standar buruk berisiko tidak terkoreksi.',
        'Keputusan sulit atau tidak populer cenderung tertunda.',
        'Tim berisiko kurang mendapat kejelasan arah strategis jika hanya menerima dukungan emosional.',
      ],
    },
    developmentOpportunities: {
      overview:
        'Gaya Affiliative paling berdampak ketika digunakan sebagai perekat relasi di momen transisi, pembentukan tim baru, atau pemulihan pasca-krisis.',
      opportunities: [
        'Membangun fondasi rasa saling percaya saat menggabungkan tim dari unit bisnis berbeda.',
        'Menjaga retensi talenta di masa perubahan organisasi yang memicu kecemasan kerja.',
      ],
      styleCombinations:
        'Daniel Goleman (2000) menyarankan agar gaya Affiliative dipadukan dengan Authoritative Leadership: Affiliative menjaga hati dan harmoni tim, sementara Authoritative memastikan arah tujuan dan standar tetap jelas.',
    },
    corporateCaseStudy: {
      title: 'Mediasi Konflik Prioritas antara Tim Creative dan Koordinator Kampanye',
      divisionContext: 'Divisi Creative & Campaign Operations',
      illustrationNote:
        'Ilustrasi pembelajaran (simulasi skenario korporat media & teknologi, bukan peristiwa aktual perusahaan).',
      situation:
        'Desainer senior dan koordinator kampanye terlibat gesekan berulang mengenai permintaan revisi mendadak, sehingga suasana rapat tim menegang dan memperlambat pengiriman aset.',
      leadershipApplication: [
        'Supervisor menemui keduanya secara terpisah untuk mendengarkan tekanan dan sudut pandang masing-masing tanpa menghakimi.',
        'Keduanya diajak berdialog bersama dalam suasana aman dengan fokus menyepakati perbaikan alur kerja, bukan mencari siapa yang salah.',
        'Disepakati batas waktu permintaan revisi harian yang adil bagi kedua peran.',
      ],
      outcomeAndReflection:
        'Ketegangan personal mereda dan kolaborasi kembali lancar karena kedua pihak merasa dipahami sebelum masuk ke kesepakatan aturan main baru.',
    },
    keyTakeaways: [
      'Affiliative sangat berharga untuk memulihkan kepercayaan, meredakan konflik, dan menjaga moral tim.',
      'Empati tidak boleh mengaburkan standar kinerja atau menunda umpan balik konstruktif yang jujur.',
      'Kombinasi Affiliative dan Authoritative menciptakan keseimbangan antara kehangatan manusiawi dan ketegasan arah.',
    ],
    comparisonRow: {
      mainFocus: 'Harmoni tim, empati, dan ikatan emosional',
      characteristics: 'Hangat, suportif, mengutamakan relasi, rajin memberi apresiasi',
      communicationStyle: 'Empatik, personal, mendengarkan perasaan dan perspektif tim',
      decisionMaking: 'Mempertimbangkan dampak emosional dan kohesi tim',
      teamMotivation: 'Rasa diterima, dihargai tulus, dan suasana kerja yang aman',
      idealSituation: 'Meredakan konflik, memulihkan kepercayaan, tim baru atau pasca-stres',
      potentialRisk: 'Standar kerja melonggar dan kritik korektif sering tertunda',
    },
    relatedSlugs: ['authoritative', 'coaching', 'democratic'],
    sources: [
      {
        label: 'Goleman, D. (2000). Leadership That Gets Results — Harvard Business Review',
        url: 'https://hbr.org/2000/03/leadership-that-gets-results',
      },
      {
        label: 'BINUS University (2017) — 6 Leadership Style',
        url: 'https://sis.binus.ac.id/2017/05/05/6-leadership-style/',
      },
      {
        label: 'BINUS University (2019) — 6 Managerial Leadership Styles',
        url: 'https://sis.binus.ac.id/2019/02/12/6-managerial-leadership-styles/',
      },
    ],
  },
];
