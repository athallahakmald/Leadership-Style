import {LeadershipStyleModule} from '../types/leadership';

export const LEADERSHIP_STYLES_PART_1: LeadershipStyleModule[] = [
  {
    id: 'coercive',
    order: 1,
    name: 'Coercive Leadership',
    tagline: '"Do what I tell you."',
    indonesianSubtitle: 'Kepemimpinan Berbasis Kepatuhan Segera',
    shortSummary:
      'Pendekatan direktif dengan instruksi tegas dan kepatuhan instan, efektif sebagai intervensi darurat jangka pendek saat krisis operasional.',
    climateImpact: {
      overallEffect: 'Cenderung berdampak negatif terhadap iklim kerja jika digunakan rutin',
      golemanNote:
        'Dalam kajian Goleman (2000), gaya Coercive tercatat memiliki dampak paling negatif terhadap fleksibilitas dan rasa memiliki tim bila diterapkan sebagai gaya sehari-hari, namun krusial untuk menyelamatkan organisasi pada situasi krisis mendesak.',
    },
    theme: {
      accentHex: '#B91C1C',
      textClass: 'text-red-700',
      softBgClass: 'bg-red-50',
      borderClass: 'border-red-200',
      solidBgClass: 'bg-red-700',
      hoverBgClass: 'hover:bg-red-800',
      ringClass: 'focus-visible:ring-red-600',
    },
    definition: {
      summary:
        'Coercive Leadership adalah gaya kepemimpinan yang menuntut kepatuhan langsung dari anggota tim terhadap instruksi spesifik pemimpin. Dalam kerangka Daniel Goleman, gaya ini berpusat pada kendali penuh atas keputusan dan eksekusi untuk menghentikan penyimpangan atau merespons kondisi darurat secara cepat.',
      corePrinciple:
        'Prinsip dasarnya adalah kejelasan komando tunggal dan kecepatan eksekusi: ketidakjelasan atau perdebatan berkepanjangan dianggap berisiko memperbesar dampak krisis.',
      primaryOrientation:
        'Orientasi utama pemimpin adalah kepatuhan prosedural, stabilitas operasional segera, dan pencapaian target minimum yang tidak bisa ditawar dalam waktu sempit.',
      objective:
        'Tujuan pendekatan ini adalah memutus kebuntuan, menghentikan kerusakan operasional atau reputasi, serta memulihkan ketertiban kerja secara instan.',
      relationshipImpact:
        'Dalam hubungan kerja, gaya ini menciptakan jarak hierarkis yang jelas. Jika berlangsung sebentar saat krisis, anggota tim dapat memahami urgensinya; namun jika berlangsung terus-menerus, anggota tim berisiko kehilangan rasa percaya diri, inisiatif, dan keterikatan emosional terhadap pekerjaan.',
    },
    characteristics: {
      behaviorPattern:
        'Pemimpin bersikap sangat direktif, tegas, fokus pada kesalahan atau penyimpangan standar, dan memantau eksekusi langkah demi langkah.',
      givingDirection:
        'Arahan diberikan dalam bentuk instruksi konkret yang spesifik (apa, siapa, kapan, bagaimana) tanpa membuka ruang negosiasi panjang.',
      managingTeam:
        'Anggota tim dikelola melalui pembagian tugas yang ketat dan batas waktu yang terukur ketat per jam atau per hari.',
      teamInvolvement:
        'Tingkat keterlibatan anggota tim dalam merancang solusi sangat rendah karena fokus utama adalah pelaksanaan instruksi secara akurat.',
      targetVsInterpersonal:
        'Orientasi terhadap penyelamatan target dan kepatuhan jauh lebih dominan dibandingkan kepekaan terhadap kenyamanan interpersonal.',
      supervisionAndFeedback:
        'Pengawasan berlangsung intensif (close monitoring). Feedback umumnya berfokus pada koreksi atas kesalahan atau ketidaksesuaian standar.',
      workplaceExamples: [
        'Memimpin tim Technology saat terjadi gangguan server tayangan digital dengan memberikan instruksi urutan pemulihan yang wajib diikuti setiap engineer.',
        'Menetapkan protokol darurat kepatuhan regulasi atau hak cipta konten sebelum siaran langsung dimulai.',
        'Mengambil alih koordinasi proyek ketika tenggat kritis tinggal beberapa jam dan alur kerja tim sebelumnya macet total.',
      ],
    },
    communication: {
      deliveringInstructions:
        'Instruksi disampaikan secara singkat, lugas, satu arah, dengan penekanan pada prioritas mutlak dan tenggat waktu yang pasti.',
      givingFeedback:
        'Feedback diberikan secara langsung pada titik kesalahan dan segera menuntut perbaikan tanpa basa-basi panjang.',
      listeningToOpinions:
        'Ruang mendengarkan pendapat sangat terbatas; masukan hanya diterima jika berkaitan langsung dengan fakta teknis penghambat eksekusi.',
      settingExpectations:
        'Ekspektasi dinyatakan sebagai standar wajib yang harus dipenuhi, lengkap dengan konsekuensi jika tidak tercapai.',
      handlingDisagreements:
        'Perbedaan pendapat umumnya ditunda atau dihentikan sementara agar fokus tim tidak terpecah dari eksekusi mendesak.',
      samplePhrases: [
        {
          context: 'Insiden Operasional Sistem',
          phrase:
            '"Hentikan dulu eksperimen fitur baru. Fokus seluruh squad saat ini adalah rollback ke rilis stabil dalam 20 menit, dan laporkan statusnya setiap 5 menit."',
        },
        {
          context: 'Kepatuhan Standar Tayang',
          phrase:
            '"Materi ini belum memenuhi standar legal dan brand guideline. Revisi bagian disclaimer sekarang sesuai catatan saya, kirim ulang pukul 15.00."',
        },
        {
          context: 'Penyelamatan Deadline Kritis',
          phrase:
            '"Untuk hari ini, ikuti urutan prioritas yang sudah saya tetapkan di papan tugas. Diskusi evaluasi metode kerja akan kita lakukan besok pagi setelah rilis selesai."',
        },
      ],
    },
    problemSolving: {
      problemIdentification:
        'Masalah diidentifikasi secara cepat melalui indikator operasional yang melenceng (downtime, keterlambatan fatal, pelanggaran kepatuhan).',
      informationGathering:
        'Pemimpin menggali fakta inti secara langsung kepada penanggung jawab teknis untuk mengetahui akar gangguan sesegera mungkin.',
      teamInvolvementLevel:
        'Keterlibatan tim dibatasi pada pelaporan fakta lapangan dan eksekusi langkah perbaikan yang diperintahkan.',
      alternativeSolutions:
        'Pemimpin memilih satu solusi tercepat yang dinilai paling aman dan terbukti, bukan melakukan brainstorming banyak opsi.',
      correctiveAction:
        'Tindakan korektif ditetapkan secara sepihak oleh pemimpin dan langsung dijalankan saat itu juga.',
      evaluation:
        'Evaluasi dilakukan secara biner berdasarkan apakah kondisi kritis sudah kembali normal dan terkendali dalam batas waktu yang ditetapkan.',
      caseSimulation: {
        title: 'Simulasi Pembelajaran: Gangguan Sistem Streaming & Pengelolaan Konten Darurat',
        divisionContext: 'Divisi Technology & Operations (Simulasi Kasus Korporat)',
        scenario:
          'Pada malam peluncuran program siaran unggulan, tim Technology menghadapi lonjakan trafik yang memicu kegagalan otentikasi pengguna. Penundaan respons lebih dari 15 menit berisiko mengganggu pengalaman pemirsa dan kampanye komersial.',
        steps: [
          'Identifikasi cepat: Manager Technology menghentikan diskusi antar-tim yang saling menyalahkan dan memetakan satu titik kegagalan utama pada layanan login.',
          'Instruksi tunggal: Manager mengarahkan dua engineer senior fokus melakukan isolasi cache dan satu engineer menyiapkan jalur failover.',
          'Kontrol eksekusi: Update status wajib dilaporkan di ruang koordinasi setiap 5 menit tanpa interupsi topik lain.',
          'Pemulihan & evaluasi: Setelah sistem stabil, manager menutup mode darurat dan menjadwalkan post-mortem berbasis fakta keesokan harinya dengan gaya Democratic.',
        ],
      },
    },
    decisionMaking: {
      decisionOwner: 'Sepenuhnya berada di tangan pemimpin (top-down).',
      teamInvolvement: 'Minimal; anggota tim berperan sebagai pelaksana keputusan.',
      requiredInformation:
        'Data faktual berisiko tinggi yang ringkas dan mendesak (status sistem, dampak bisnis langsung, batas waktu).',
      decisionSpeed: 'Sangat cepat karena tidak melalui proses konsensus.',
      riskConsideration:
        'Memprioritaskan mitigasi risiko jangka pendek yang nyata (kerugian operasional segera) meski berpotensi memicu resistensi jangka panjang.',
      consultationOrDelegation:
        'Tidak didelegasikan selama masa darurat, namun keputusan operasional rutin harus segera dikembalikan kepada tim setelah situasi stabil.',
      corporateExample: {
        title: 'Simulasi Pembelajaran: Penarikan Materi Kampanye Bermasalah',
        context:
          'Menjelang jam tayang utama, tim Corporate Communication menemukan kekeliruan data klaim pada materi promosi digital yang sudah terpasang.',
        decisionProcess:
          'Manager langsung memutuskan penarikan sementara materi dalam 10 menit, menginstruksikan tim Creative mengganti aset cadangan yang telah disetujui, lalu baru menggelar evaluasi internal setelah materi aman.',
      },
    },
    teamMotivation: {
      motivationNote:
        'Catatan penting: Gaya Coercive bukan instrumen motivasi jangka panjang. Setiap anggota tim memiliki pemicu motivasi yang berbeda—ada yang terdorong oleh tantangan otonomi, ada yang oleh pengakuan dan kejelasan arah. Oleh karena itu, dalam situasi yang menuntut ketegasan, pemimpin tetap harus menjaga martabat tim.',
      motivatingFactors: [
        'Kejelasan mutlak mengenai prioritas penyelamatan saat kondisi kacau sehingga tim tidak kebingungan.',
        'Rasa aman bahwa pemimpin berani mengambil tanggung jawab atas keputusan sulit di garis depan.',
        'Pengakuan segera setelah fase krisis berhasil dilewati bersama.',
      ],
      appreciationForm:
        'Apresiasi paling tepat diberikan setelah masa kritis berakhir berupa pengakuan spesifik atas ketangguhan dan kedisiplinan tim.',
      buildingTrust:
        'Kepercayaan dijaga dengan memastikan ketegasan ditujukan pada penyelamatan standar kerja, bukan menyerang pribadi anggota tim.',
      increasingEngagement:
        'Keterlibatan dipulihkan dengan membuka sesi evaluasi dua arah segera setelah kondisi darurat mereda.',
      sustainingMorale:
        'Semangat kerja dipertahankan dengan membatasi durasi penggunaan gaya ini sependek mungkin dan menyampaikan alasan bisnis di balik instruksi keras tersebut.',
      growthAndChallenge:
        'Dalam kondisi darurat, pertumbuhan berasal dari kemampuan tim menjaga ketenangan dan eksekusi presisi di bawah tekanan.',
      managerActionExample:
        'Setelah insiden selesai, seorang supervisor Technology tidak langsung memberi tugas baru, melainkan mengapresiasi kontribusi konkret setiap anggota di grup tim dan mengajak tim berdiskusi santai mengenai perbaikan pencegahan.',
    },
    lessSuitableSituations: [
      {
        situationTitle: 'Proyek Inovasi & Pengembangan Konten Kreatif',
        characteristics:
          'Pekerjaan membutuhkan eksplorasi ide baru, eksperimen desain, atau penyusunan konsep kampanye lintas divisi.',
        whyLessSuitable:
          'Perintah satu arah mematikan rasa aman psikologis untuk mengusulkan gagasan orisinal.',
        negativeImpact:
          'Anggota tim menjadi pasif, hanya menunggu perintah, dan enggan mengambil inisiatif perbaikan.',
        performanceRisk:
          'Kualitas output menjadi standar atau hambar, serta meningkatnya risiko turnover pada talenta kreatif.',
        recommendedAlternative: 'Democratic Leadership atau Authoritative Leadership.',
      },
      {
        situationTitle: 'Mengelola Karyawan Berpengalaman Tinggi (Senior Specialist)',
        characteristics:
          'Anggota tim memiliki kompetensi teknis tinggi dan terbiasa bekerja mandiri.',
        whyLessSuitable:
          'Pengawasan mikro dan instruksi kaku dianggap sebagai bentuk ketidakpercayaan terhadap profesionalisme mereka.',
        negativeImpact:
          'Menurunkan motivasi intrinsik, menimbulkan friksi tersembunyi, atau kepatuhan semu (malicious compliance).',
        performanceRisk:
          'Tim kehilangan kecepatan inisiatif karena bergantung pada persetujuan atasan untuk hal-hal kecil.',
        recommendedAlternative: 'Authoritative Leadership atau Pacesetting Leadership (secara terukur).',
      },
    ],
    underPressure: {
      conceptualDisclaimer:
        'Respons di bawah tekanan merupakan kemungkinan pola perilaku yang sering muncul ketika pemimpin terlalu mengandalkan gaya ini, bukan kepastian mutlak bagi setiap individu.',
      possibleResponses: [
        'Cenderung menaikkan nada bicara, memperpendek kesabaran, dan melakukan micromanagement ekstrem.',
        'Berpotensi memandang pertanyaan klarifikasi dari anggota tim sebagai pembangkangan.',
        'Mengambil alih pekerjaan anggota tim secara mendadak tanpa penjelasan.',
      ],
      behavioralShifts:
        'Pemimpin berisiko bergeser dari ketegasan profesional yang fokus pada solusi menjadi kontrol emosional yang reaktif.',
      relationshipRisks:
        'Hilangnya kepercayaan tim, munculnya budaya takut melapor kesalahan secara jujur (fear-based silence), dan keretakan kolaborasi.',
      communicationDecisionPitfalls:
        'Keputusan dibuat tergesa-gesa tanpa verifikasi data lapangan, serta instruksi yang memicu kebingungan karena disampaikan dalam kondisi emosi tinggi.',
      selfRegulationStrategies: [
        'Terapkan jeda sadar 10 detik sebelum merespons kegagalan teknis atau keterlambatan.',
        'Pisahkan fakta masalah dari penilaian terhadap karakter pribadi anggota tim.',
        'Gunakan pertanyaan klarifikasi singkat ("Apa hambatan paling kritikal saat ini?") sebelum mengeluarkan perintah korektif.',
      ],
      maintainingObjectivityAndIntegrity:
        'Menjaga integritas berarti tidak mencari kambing hitam dan tetap memegang tanggung jawab manajerial di hadapan manajemen atas maupun tim.',
      adaptingStyleWhenSituationChanges:
        'Begitu indikator kritis terlewati, pemimpin secara sadar menurunkan intensitas komando dan beralih ke Coaching atau Democratic untuk pemulihan dan pembelajaran tim.',
      pressureScenario: {
        situation:
          'Simulasi Pembelajaran: Menjelang presentasi klien korporat, materi presentasi dari tim Marketing dan Creative belum selaras dan waktu tersisa 45 menit.',
        recommendedAction:
          'Alih-alih memarahi tim di depan ruangan, manager menarik napas, membagi tiga tugas penyesuaian konkret selama 25 menit, tetap tenang saat memantau progres, lalu menjadwalkan evaluasi proses kerja keesokan harinya.',
      },
    },
    swotAnalysis: {
      strengths: [
        'Menghasilkan kejelasan komando instan di tengah kekacauan atau kebingungan.',
        'Mampu menghentikan pelanggaran prosedur atau krisis operasional dengan cepat.',
        'Memberikan struktur tegas bagi tim atau individu yang sama sekali tidak tahu harus memulai dari mana.',
      ],
      weaknesses: [
        'Berpotensi merusak iklim kerja, fleksibilitas, dan rasa memiliki tim jika dipakai terus-menerus.',
        'Membuat organisasi terlalu bergantung pada kehadiran pemimpin untuk setiap keputusan.',
        'Menghambat munculnya inovasi dan keberanian tim menyampaikan risiko sejak dini.',
      ],
      opportunities: [
        'Situasi krisis sistem, pemulihan pasca-insiden, atau perubahan regulasi mendesak yang menuntut kepatuhan 100%.',
        'Fase awal turnaround unit bisnis yang mengalami penurunan disiplin operasional drastis.',
        'Kesempatan mengombinasikan ketegasan awal (Coercive singkat) dengan Authoritative begitu jalur stabilitas terbentuk.',
      ],
      strengthsVsOpportunitiesNote:
        'Strengths adalah kapabilitas bawaan dari gaya Coercive (kecepatan komando), sedangkan Opportunities adalah kondisi eksternal di mana ketegasan tersebut memberi nilai tambah nyata.',
    },
    comparisonSummary: {
      mainFocus: 'Kepatuhan instan & pengendalian krisis',
      communicationApproach: 'Direktif, satu arah, singkat, berorientasi instruksi',
      decisionMakingApproach: 'Terpusat pada pemimpin (top-down cepat)',
      teamMotivation: 'Kejelasan batas & penghindaran risiko mendesak (tidak efektif jangka panjang)',
      idealSituation: 'Krisis operasional, insiden teknis, atau kepatuhan darurat',
      potentialRisk: 'Menurunkan rasa memiliki, inisiatif, dan keterbukaan tim',
    },
    inlineSources: [
      'Goleman, D. (2000). Leadership That Gets Results. Harvard Business Review.',
      'BINUS University (2017). 6 Leadership Style; & BINUS University (2019). 6 Managerial Leadership Styles.',
    ],
  },
  {
    id: 'authoritative',
    order: 2,
    name: 'Authoritative Leadership',
    tagline: '"Come with me."',
    indonesianSubtitle: 'Kepemimpinan Visioner dan Pemberi Arah',
    shortSummary:
      'Memobilisasi tim menuju visi bersama dengan menjelaskan "mengapa" di balik target, sembari memberi ruang cara kerja yang fleksibel bagi tim.',
    climateImpact: {
      overallEffect: 'Memberikan dampak paling positif terhadap iklim kerja tim',
      golemanNote:
        'Berdasarkan temuan Goleman (2000), gaya Authoritative secara konsisten menunjukkan korelasi positif terkuat terhadap seluruh dimensi iklim kerja—terutama kejelasan standar, tanggung jawab, dan komitmen visi.',
    },
    theme: {
      accentHex: '#1D4ED8',
      textClass: 'text-blue-700',
      softBgClass: 'bg-blue-50',
      borderClass: 'border-blue-200',
      solidBgClass: 'bg-blue-700',
      hoverBgClass: 'hover:bg-blue-800',
      ringClass: 'focus-visible:ring-blue-600',
    },
    definition: {
      summary:
        'Authoritative Leadership (sering pula disebut gaya Visioner) adalah pendekatan kepemimpinan yang menyatukan tim melalui visi jangka panjang yang jelas dan bermakna. Pemimpin menetapkan arah tujuan akhir dan standar keberhasilan, namun memberikan kebebasan kepada anggota tim untuk memilih cara terbaik mencapainya.',
      corePrinciple:
        'Prinsip dasarnya adalah keselarasan makna (alignment of purpose): orang akan bekerja dengan komitmen tinggi ketika memahami bagaimana peran hariannya berkontribusi pada tujuan besar organisasi.',
      primaryOrientation:
        'Orientasi utama pemimpin adalah arah strategis, kejelasan visi, makna pekerjaan, dan pemberdayaan tim dalam batasan tujuan bersama.',
      objective:
        'Tujuan pendekatan ini adalah menggerakkan tim menghadapi perubahan, menyelaraskan prioritas lintas fungsi, serta menumbuhkan antusiasme dan akuntabilitas.',
      relationshipImpact:
        'Membangun hubungan berbasis rasa hormat profesional dan kepercayaan. Anggota tim merasa diarahkan sekaligus dihargai otonominya.',
      clarificationNote:
        'Perbedaan Penting — Authoritative vs. Autocratic Leadership: Dalam model Daniel Goleman, Authoritative BUKAN berarti otoriter atau pengambilan keputusan sepihak secara kaku (Autocratic/Coercive). Pemimpin Authoritative bersikap tegas pada visi dan tujuan akhir ("Come with me"), namun terbuka dan fleksibel terhadap ide serta cara kerja tim untuk mencapai visi tersebut.',
    },
    characteristics: {
      behaviorPattern:
        'Pemimpin bersikap persuasif, antusias, komunikatif mengenai gambaran besar bisnis, dan konsisten menghubungkan tugas harian dengan strategi perusahaan.',
      givingDirection:
        'Arahan berfokus pada tujuan akhir ("what" dan "why"), bukan mengatur langkah mikro ("how") kecuali tim membutuhkannya.',
      managingTeam:
        'Mengelola tim dengan membangun pemahaman bersama tentang indikator keberhasilan, lalu memercayai anggota tim mengeksekusinya.',
      teamInvolvement:
        'Keterlibatan tinggi dalam merumuskan cara eksekusi dan inovasi, sementara arah visi utama dikawal oleh pemimpin.',
      targetVsInterpersonal:
        'Menyeimbangkan ketegasan terhadap target strategis dengan inspirasi dan penghargaan terhadap kontribusi setiap individu.',
      supervisionAndFeedback:
        'Pengawasan berbasis pencapaian tonggak (milestones). Feedback diberikan dengan mengaitkan hasil kerja terhadap dampaknya bagi visi tim atau perusahaan.',
      workplaceExamples: [
        'Menjelaskan kepada tim Marketing mengapa pergeseran kampanye ke kanal digital-interaktif penting bagi pertumbuhan pemirsa tahun ini sebelum tim merancang eksekusinya.',
        'Menyelaraskan tim Creative, Technology, dan Operations dalam peluncuran produk media baru dengan memetakan visi pengalaman pengguna yang ingin dicapai.',
        'Mengajak anggota tim yang jenuh melihat kembali dampak nyata proyek mereka terhadap pelanggan.',
      ],
    },
    communication: {
      deliveringInstructions:
        'Instruksi diawali dengan konteks tujuan besar, dilanjutkan dengan kriteria hasil yang diharapkan, dan diakhiri dengan kepercayaan ruang inisiatif.',
      givingFeedback:
        'Feedback positif dan korektif selalu dikaitkan dengan seberapa jauh hasil tersebut mendukung atau menjauhkan tim dari tujuan bersama.',
      listeningToOpinions:
        'Aktif mendengarkan usulan cara kerja, eksperimen, maupun kendala lapangan selama masih berada dalam koridor visi yang disepakati.',
      settingExpectations:
        'Ekspektasi disampaikan secara transparan terkait standar kualitas, dampak bisnis, dan tenggat utama.',
      handlingDisagreements:
        'Perbedaan pendapat diselesaikan dengan mengembalikan diskusi pada pertanyaan: "Pendekatan mana yang paling mendekatkan kita ke tujuan bersama?"',
      samplePhrases: [
        {
          context: 'Penyelarasan Strategi Marketing',
          phrase:
            '"Tujuan utama kita kuartal ini adalah meningkatkan retensi pemirsa muda sebesar 15%. Saya serahkan kepada kalian untuk merancang format kampanye paling relevan, mari kita tinjau konsep awalnya Kamis ini."',
        },
        {
          context: 'Kolaborasi Lintas Divisi',
          phrase:
            '"Setiap divisi punya tantangan teknis masing-masing, tetapi pengguna kita hanya menilai satu pengalaman utuh. Mari pastikan setiap keputusan desain dan sistem mengarah pada kemudahan pengguna tersebut."',
        },
        {
          context: 'Memberi Feedback Kontekstual',
          phrase:
            '"Pendekatan visual ini sudah sangat kuat secara estetika, namun belum cukup menonjolkan pesan utama program kita. Bagaimana jika kita sesuaikan headline-nya agar selaras dengan positioning brand?"',
        },
      ],
    },
    problemSolving: {
      problemIdentification:
        'Mengidentifikasi masalah dari sudut pandang deviasi terhadap arah strategis atau pengalaman pelanggan, bukan sekadar kelalaian teknis sesaat.',
      informationGathering:
        'Mengumpulkan data kinerja pasar, masukan lintas fungsi, dan pandangan tim eksekutor untuk memahami gambaran menyeluruh.',
      teamInvolvementLevel:
        'Tinggi dalam mengeksplorasi metode perbaikan dan menyusun rencana eksekusi baru.',
      alternativeSolutions:
        'Mendorong tim mengusulkan alternatif kreatif yang tetap menjaga integritas tujuan utama.',
      correctiveAction:
        'Tindakan korektif dirumuskan sebagai penyesuaian strategi atau alur kerja yang disepakati bersama.',
      evaluation:
        'Dievaluasi melalui ketercapaian outcome bisnis serta peningkatan pemahaman dan rasa kepemilikan tim.',
      caseSimulation: {
        title: 'Simulasi Pembelajaran: Penyesuaian Strategi Kampanye & Perubahan Pasar',
        divisionContext: 'Divisi Marketing & Business Strategy (Simulasi Kasus Korporat)',
        scenario:
          'Tren konsumsi audiens bergeser cepat ke konten berdurasi pendek sehingga performa kampanye konvensional tim Marketing menurun selama dua bulan berturut-turut.',
        steps: [
          'Menetapkan arah baru: Manager memaparkan data pergeseran perilaku audiens dan menjelaskan visi baru kampanye yang lebih interaktif.',
          'Membuka ruang eksekusi: Tim konten dan media buying diminta mengusulkan dua konsep uji coba tanpa dibatasi format lama.',
          'Menetapkan batasan jelas: Manager menggarisbawahi batas anggaran, etika brand, dan metrik keberhasilan dalam 30 hari.',
          'Evaluasi bersama: Setelah 30 hari, tim meninjau hasil eksperimen dan mengadopsi pendekatan yang paling efektif.',
        ],
      },
    },
    decisionMaking: {
      decisionOwner:
        'Pemimpin memegang keputusan terkait visi, arah strategis, dan standar utama; tim memiliki otonomi pada keputusan teknis dan taktis harian.',
      teamInvolvement: 'Konsultatif dan memberdayakan dalam pemilihan cara eksekusi.',
      requiredInformation:
        'Wawasan pasar, tujuan organisasi, kapasitas sumber daya tim, serta risiko jangka menengah.',
      decisionSpeed:
        'Sedang hingga cepat—cukup cepat karena visi jelas, namun tetap menyisihkan waktu untuk penyelarasan tim.',
      riskConsideration:
        'Memperhitungkan risiko kehilangan arah strategis atau tidak selarasnya ekspektasi jika komunikasi visi kurang konkret.',
      consultationOrDelegation:
        'Keputusan arah besar dikonsultasikan dan ditetapkan pemimpin; keputusan implementasi teknis didelegasikan kepada tim yang kompeten.',
      corporateExample: {
        title: 'Simulasi Pembelajaran: Prioritisasi Multi-Proyek dengan Deadline Berdekatan',
        context:
          'Seorang Manager operasional media menghadapi tiga proyek serentak dari unit bisnis berbeda dengan kapasitas tim terbatas.',
        decisionProcess:
          'Manager menetapkan kriteria prioritas berdasarkan dampak terhadap strategi utama perusahaan tahun berjalan, mengomunikasikan urutan prioritas tersebut secara transparan kepada seluruh pemangku kepentingan, lalu membiarkan masing-masing lead menyusun jadwal detail eksekusi.',
      },
    },
    teamMotivation: {
      motivationNote:
        'Mengingat setiap individu termotivasi oleh hal yang berbeda, pendekatan Authoritative sangat kuat bagi karyawan yang membutuhkan makna kerja dan otonomi, sementara karyawan yang lebih menyukai kepastian detail tetap memerlukan rambu yang jelas.',
      motivatingFactors: [
        'Memahami makna dan kontribusi nyata pekerjaan mereka bagi kesuksesan organisasi.',
        'Kepercayaan dan kebebasan untuk bereksperimen dalam mencapai target.',
        'Rasa menjadi bagian dari perjalanan transformasi yang penting.',
      ],
      appreciationForm:
        'Apresiasi disampaikan dengan menyoroti bagaimana kerja keras individu tersebut menggerakkan misi besar tim.',
      buildingTrust:
        'Kepercayaan dibangun melalui konsistensi antara visi yang diucapkan pemimpin dengan keputusan nyata sehari-hari.',
      increasingEngagement:
        'Mengaitkan setiap penugasan proyek baru dengan dampak strategis dan peluang belajar tim.',
      sustainingMorale:
        'Menjaga semangat kerja saat proyek panjang terasa melelahkan dengan mengingatkan kembali tonggak pencapaian yang sudah diraih menuju visi.',
      growthAndChallenge:
        'Memberi tantangan berupa tujuan yang ambisius namun bermakna, lalu memberi ruang kreativitas untuk menaklukkannya.',
      managerActionExample:
        'Di awal rapat mingguan, seorang manager memulai dengan membagikan kisah nyata dampak program tim terhadap pengguna atau mitra bisnis sebelum masuk ke daftar tugas teknis.',
    },
    lessSuitableSituations: [
      {
        situationTitle: 'Memimpin Tim yang Jauh Lebih Berpengalaman dari Pemimpin',
        characteristics:
          'Anggota tim merupakan pakar senior atau spesialis yang menguasai strategi bidangnya jauh lebih dalam daripada manajer baru.',
        whyLessSuitable:
          'Jika pemimpin memaksakan visi pribadi tanpa memahami keahlian mereka, pemimpin dapat terlihat sok tahu atau tidak kredibel.',
        negativeImpact:
          'Munculnya sikap skeptis atau penolakan halus dari anggota tim senior.',
        performanceRisk:
          'Arah yang dipilih bisa keliru secara teknis karena mengabaikan keahlian kolektif.',
        recommendedAlternative: 'Democratic Leadership.',
      },
      {
        situationTitle: 'Krisis Mendesak yang Butuh Eksekusi Detik Ini Juga',
        characteristics:
          'Situasi kegagalan sistem atau darurat operasional di mana tidak ada waktu menjelaskan gambaran besar.',
        whyLessSuitable:
          'Penjelasan filosofis atau ajakan visi memperlambat respons penyelamatan segera.',
        negativeImpact: 'Tim bisa ragu bertindak cepat karena menunggu keselarasan pemahaman.',
        performanceRisk: 'Kerugian operasional melebar akibat lambatnya komando langsung.',
        recommendedAlternative: 'Coercive Leadership (jangka sangat pendek).',
      },
    ],
    underPressure: {
      conceptualDisclaimer:
        'Respons di bawah tekanan menggambarkan kecenderungan risiko perilaku yang mungkin muncul, bukan kepastian sifat pribadi setiap pemimpin.',
      possibleResponses: [
        'Berpotensi terus berbicara tentang visi besar yang abstrak tanpa menjawab kebutuhan operasional konkret yang mendesak tim.',
        'Cenderung menjadi kurang sabar ketika ada anggota tim yang lambat memahami gambaran besar.',
        'Berisiko meyakini bahwa visi pribadinya pasti benar dan mengabaikan sinyal peringatan teknis dari lapangan.',
      ],
      behavioralShifts:
        'Visi yang semula menginspirasi dapat berubah menjadi retorika yang terasa jauh dari realitas beban kerja tim.',
      relationshipRisks:
        'Anggota tim dapat merasa beban eksekusi diserahkan sepenuhnya kepada mereka sementara pemimpin hanya memberikan konsep besar.',
      communicationDecisionPitfalls:
        'Menetapkan target waktu tidak realistis karena terlalu optimistis terhadap visi tanpa menghitung kapasitas sumber daya nyata.',
      selfRegulationStrategies: [
        'Uji realitas visi secara rutin dengan menanyakan hambatan operasional paling nyata di lapangan.',
        'Berhenti sejenak saat muncul antusiasme berlebihan untuk memverifikasi kesiapan tim, anggaran, dan jadwal.',
        'Terbuka menerima koreksi data bahkan jika bertentangan dengan rencana ideal awal.',
      ],
      maintainingObjectivityAndIntegrity:
        'Menjaga integritas berarti memastikan janji visi kepada manajemen dan tim ditopang oleh rencana kerja yang jujur dan kapasitas yang memadai.',
      adaptingStyleWhenSituationChanges:
        'Saat tim kebingungan menerjemahkan visi menjadi aksi harian, kombinasikan dengan Coaching atau Democratic untuk merumuskan langkah praktis.',
      pressureScenario: {
        situation:
          'Simulasi Pembelajaran: Manajemen puncak meminta peluncuran produk digital dipercepat sebulan, membuat tim lintas divisi mulai kelelahan dan skeptis terhadap target.',
        recommendedAction:
          'Manager menahan diri agar tidak sekadar memberi pidato motivasi, duduk bersama lead teknis untuk memetakan ulang fitur prioritas (MVP), memangkas pekerjaan non-kritis, dan mendampingi kesepakatan ulang ruang lingkup.',
      },
    },
    swotAnalysis: {
      strengths: [
        'Meningkatkan kejelasan tujuan dan komitmen jangka panjang di seluruh anggota tim.',
        'Mendorong kemandirian dan kreativitas karena tim bebas menentukan cara kerja.',
        'Sangat efektif menyelaraskan berbagai divisi dengan prioritas yang berbeda.',
      ],
      weaknesses: [
        'Kurang efektif jika pemimpin belum menguasai konteks bisnis atau tidak memiliki kredibilitas visi.',
        'Dapat terasa terlalu konseptual jika tidak disertai rambu eksekusi yang memadai.',
        'Tidak menjawab kebutuhan bimbingan langkah demi langkah bagi karyawan pemula.',
      ],
      opportunities: [
        'Momen perubahan arah bisnis, peluncuran unit produk baru, atau restrukturisasi tim.',
        'Proyek kolaborasi lintas divisi (Marketing, Creative, Technology, Operations, Corporate Communication) yang memerlukan satu kompas bersama.',
        'Peluang memadukan Authoritative sebagai payung visi lalu bergantian memakai Coaching dan Democratic dalam pelaksanaannya.',
      ],
      strengthsVsOpportunitiesNote:
        'Strengths adalah kemampuan gaya ini menciptakan kejelasan dan antusiasme, sedangkan Opportunities adalah momentum perubahan dan lintas fungsi di mana kejelasan arah paling dibutuhkan.',
    },
    comparisonSummary: {
      mainFocus: 'Visi bersama, arah strategis, dan makna pekerjaan',
      communicationApproach: 'Inspiratif, menekankan alasan ("why"), terbuka pada ide cara kerja',
      decisionMakingApproach: 'Arah utama oleh pemimpin; cara eksekusi diberdayakan ke tim',
      teamMotivation: 'Keterhubungan dengan tujuan besar dan otonomi profesional',
      idealSituation: 'Perubahan strategi, penyelarasan visi baru, proyek lintas divisi',
      potentialRisk: 'Terlalu abstrak jika mengabaikan realitas beban kerja atau keahlian tim senior',
    },
    inlineSources: [
      'Goleman, D. (2000). Leadership That Gets Results. Harvard Business Review.',
      'BINUS University (2017). 6 Leadership Style; & BINUS University (2019). 6 Managerial Leadership Styles.',
    ],
  },
  {
    id: 'affiliative',
    order: 3,
    name: 'Affiliative Leadership',
    tagline: '"People come first."',
    indonesianSubtitle: 'Kepemimpinan Berorientasi Harmoni dan Manusia',
    shortSummary:
      'Membangun ikatan emosional, rasa aman psikologis, dan keharmonisan tim—sangat kuat untuk memulihkan kepercayaan dan meredakan konflik internal.',
    climateImpact: {
      overallEffect: 'Berdampak positif kuat pada fleksibilitas, komunikasi, dan kepercayaan',
      golemanNote:
        'Dalam riset Goleman (2000), gaya Affiliative meningkatkan keterbukaan komunikasi dan loyalitas tim, khususnya saat tim mengalami tekanan emosional atau perpecahan, namun perlu dipadukan dengan gaya lain agar standar kinerja tetap terjaga.',
    },
    theme: {
      accentHex: '#0F766E',
      textClass: 'text-teal-700',
      softBgClass: 'bg-teal-50',
      borderClass: 'border-teal-200',
      solidBgClass: 'bg-teal-700',
      hoverBgClass: 'hover:bg-teal-800',
      ringClass: 'focus-visible:ring-teal-600',
    },
    definition: {
      summary:
        'Affiliative Leadership adalah gaya kepemimpinan yang menempatkan kesejahteraan emosional, hubungan antarmanusia, dan keharmonisan tim sebagai prioritas utama. Pemimpin meyakini bahwa tim yang saling percaya dan merasa dihargai secara personal akan menghasilkan kolaborasi dan loyalitas terbaik.',
      corePrinciple:
        'Prinsip dasarnya adalah kekuatan relasi emosional (emotional bonding): keterikatan sosial dan rasa aman psikologis menjadi fondasi produktivitas berkelanjutan.',
      primaryOrientation:
        'Orientasi utama pemimpin adalah manusia, hubungan interpersonal, empati, dan keharmonisan suasana kerja.',
      objective:
        'Tujuan pendekatan ini adalah membangun kepercayaan mendalam, memulihkan semangat tim pasca-konflik atau masa berat, serta memperkuat kolaborasi.',
      relationshipImpact:
        'Menciptakan kedekatan interpersonal yang hangat, terbuka, dan penuh dukungan; anggota tim merasa dipahami sebagai manusia seutuhnya, bukan sekadar pelaksana target.',
    },
    characteristics: {
      behaviorPattern:
        'Pemimpin hangat, mudah didekati, empatik, peka terhadap dinamika suasana hati tim, dan rajin mengapresiasi kontribusi individu.',
      givingDirection:
        'Arahan disampaikan dengan nada suportif dan memberikan keleluasaan tinggi agar karyawan merasa nyaman dalam ritme kerjanya.',
      managingTeam:
        'Mengelola tim melalui kedekatan personal, obrolan informal yang tulus, serta aktivitas penguatan kebersamaan.',
      teamInvolvement:
        'Anggota tim dilibatkan dalam membangun suasana kerja yang sehat dan didorong untuk saling mendukung satu sama lain.',
      targetVsInterpersonal:
        'Orientasi interpersonal dan kenyamanan emosional sangat menonjol, terkadang melebihi penekanan pada ketegasan evaluasi kinerja.',
      supervisionAndFeedback:
        'Pengawasan cenderung longgar. Feedback didominasi oleh pujian dan pengakuan positif untuk membangun kepercayaan diri.',
      workplaceExamples: [
        'Mengajak anggota tim berdiskusi empat mata secara tulus setelah mereka melewati pekan produksi yang sangat melelahkan.',
        'Memfasilitasi dialog mediasi yang aman saat terjadi kesalahpahaman antara dua anggota tim lintas peran.',
        'Memberikan apresiasi terbuka di depan tim terhadap usaha dan kerja sama anggota tim, bukan hanya hasil akhirnya.',
      ],
    },
    communication: {
      deliveringInstructions:
        'Disampaikan dengan gaya percakapan yang ramah, menghargai beban kerja penerima tugas, dan menekankan dukungan pemimpin.',
      givingFeedback:
        'Sangat kuat dalam memberikan apresiasi positif secara spesifik; cenderung berhati-hati dan halus saat menyampaikan kritik.',
      listeningToOpinions:
        'Mendengarkan dengan empati tinggi—tidak hanya mendengar isi fakta, tetapi juga menangkap perasaan dan kekhawatiran anggota tim.',
      settingExpectations:
        'Ekspektasi dibingkai dalam semangat saling menjaga komitmen tim dan keseimbangan kerja.',
      handlingDisagreements:
        'Berupaya menjembatani perbedaan secara personal untuk meredakan ketegangan dan mencari titik temu tanpa mempermalukan pihak mana pun.',
      samplePhrases: [
        {
          context: 'Pemulihan Pascabeban Kerja Tinggi',
          phrase:
            '"Dua minggu terakhir jadwal tayang sangat padat. Terima kasih atas daya tahan kalian semua. Hari ini kita atur ulang ritme kerja agar energi tim bisa pulih kembali."',
        },
        {
          context: 'Mediasi Konflik Antar-Anggota Tim',
          phrase:
            '"Saya tahu kalian berdua sama-sama ingin proyek ini berhasil. Mari kita dengarkan perspektif masing-masing dengan tenang supaya kerja sama kita tetap nyaman dan lancar."',
        },
        {
          context: 'Apresiasi Personal',
          phrase:
            '"Saya sangat menghargai kesediaan kamu membantu rekan di tim lain kemarin meski pekerjaanmu sendiri penuh. Kepedulian seperti itu yang membuat tim kita solid."',
        },
      ],
    },
    problemSolving: {
      problemIdentification:
        'Peka mengidentifikasi masalah yang berasal dari penurunan moral, stres kerja, kelelahan, atau friksi komunikasi antaranggota.',
      informationGathering:
        'Menggali informasi melalui percakapan personal (one-on-one) yang aman agar anggota tim bersedia terbuka mengenai hambatan sebenarnya.',
      teamInvolvementLevel:
        'Melibatkan pihak-pihak terkait untuk memulihkan hubungan dan menyepakati cara kerja sama yang lebih sehat.',
      alternativeSolutions:
        'Mencari solusi yang menjaga keterlibatan emosional dan meminimalkan gesekan antarindividu.',
      correctiveAction:
        'Tindakan korektif fokus pada perbaikan komunikasi, penataan ulang beban kerja, dan penyelarasan ekspektasi relasi.',
      evaluation:
        'Dievaluasi dari membaiknya suasana kerja, berkurangnya konflik, serta pulihnya kelancaran kolaborasi tim.',
      caseSimulation: {
        title: 'Simulasi Pembelajaran: Konflik Prioritas antara Dua Anggota Tim',
        divisionContext: 'Divisi Creative & Digital Operations (Simulasi Kasus Korporat)',
        scenario:
          'Desainer senior dan koordinator kampanye terlibat ketegangan berulang karena perbedaan persepsi prioritas revisi mendadak, hingga komunikasi tim menjadi kaku dan memperlambat rilis.',
        steps: [
          'Pendekatan individual: Supervisor berbicara terpisah dengan kedua pihak untuk mendengarkan sudut pandang dan tekanan masing-masing tanpa menghakimi.',
          'Pertemuan mediasi aman: Keduanya dipertemukan dengan aturan dasar saling mendengarkan dan fokus pada proses kerja, bukan karakter pribadi.',
          'Kesepakatan alur kerja: Bersama-sama menyusun standar jam batas permintaan revisi agar tidak memicu kelelahan mendadak.',
          'Pemantauan relasi: Supervisor mengecek kenyamanan kolaborasi keduanya pada pekan berikutnya (lalu menjaga standar batas waktu dengan gaya Authoritative/Democratic).',
        ],
      },
    },
    decisionMaking: {
      decisionOwner:
        'Pemimpin berusaha mengambil keputusan yang diterima baik oleh tim atau setelah mempertimbangkan dampak sosialnya.',
      teamInvolvement: 'Melibatkan perasaan, masukan, dan kebutuhan anggota tim sebelum memutuskan.',
      requiredInformation:
        'Kondisi beban psikologis tim, dinamika relasi antaranggota, serta kesiapan mental tim menerima perubahan.',
      decisionSpeed:
        'Sedang; bisa melambat jika keputusan berpotensi membuat sebagian tim tidak nyaman.',
      riskConsideration:
        'Berisiko menunda keputusan sulit (seperti evaluasi kinerja buruk atau penegakan disiplin) demi menjaga suasana tetap damai.',
      consultationOrDelegation:
        'Sangat baik dikonsultasikan pada hal yang menyangkut kesejahteraan dan tata cara kerja tim, namun perlu diimbangi ketegasan saat menyangkut standar bisnis mutlak.',
      corporateExample: {
        title: 'Simulasi Pembelajaran: Penataan Ulang Jadwal Kerja Saat Tekanan Produksi Tinggi',
        context:
          'Tim produksi konten mengalami kelelahan kolektif setelah rangkaian kampanye besar, sementara jadwal bulan depan sudah menanti.',
        decisionProcess:
          'Manager berdiskusi terbuka dengan tim mengenai pola kerja yang paling membantu pemulihan, lalu memutuskan sistem rotasi dukungan lintas anggota dan fleksibilitas jam kerja sementara agar moral tetap terjaga tanpa mengorbankan tenggat utama.',
      },
    },
    teamMotivation: {
      motivationNote:
        'Kebutuhan motivasi anggota tim beragam: sebagian karyawan sangat terdorong oleh rasa memiliki dan dukungan empatik, sementara sebagian lainnya lebih membutuhkan tantangan kompetitif atau kejelasan target terukur. Affiliative sangat efektif menjangkau sisi keterikatan manusiawi tim.',
      motivatingFactors: [
        'Merasa diterima, didengarkan, dan dihargai secara tulus sebagai individu.',
        'Lingkungan kerja yang saling mendukung dan bebas dari politik internal yang tidak sehat.',
        'Pengakuan positif atas usaha dan sikap kooperatif.',
      ],
      appreciationForm:
        'Pujian tulus yang personal, ucapan terima kasih spesifik di depan tim, serta kepedulian nyata pada keseimbangan kerja-hidup.',
      buildingTrust:
        'Menunjukkan empati konsisten, menepati janji dukungan, dan tidak menyebarkan keluhan pribadi anggota tim kepada pihak lain.',
      increasingEngagement:
        'Menciptakan ruang berbagi informal dan mendorong kerja sama antaranggota lintas keahlian.',
      sustainingMorale:
        'Merayakan pencapaian kecil bersama serta meredam kepanikan dengan kehadiran pemimpin yang menenangkan.',
      growthAndChallenge:
        'Memberi rasa aman sehingga anggota tim berani mencoba peran kolaboratif baru tanpa takut langsung disalahkan saat belajar.',
      managerActionExample:
        'Seorang supervisor menyisihkan 15 menit rutin setiap dua pekan untuk check-in non-teknis dengan masing-masing anggota tim guna menanyakan kondisi kerja dan hambatan yang mereka rasakan.',
    },
    lessSuitableSituations: [
      {
        situationTitle: 'Menangani Kinerja Buruk yang Berulang (Chronic Underperformance)',
        characteristics:
          'Anggota tim berulang kali gagal memenuhi standar kualitas atau melanggar komitmen meskipun telah dibantu.',
        whyLessSuitable:
          'Keengganan memberi kritik tegas membuat karyawan tidak menyadari keseriusan kesalahannya.',
        negativeImpact:
          'Anggota tim lain yang berkinerja tinggi dapat merasa tidak adil dan kehilangan respek kepada pemimpin.',
        performanceRisk: 'Standar kualitas tim turun secara keseluruhan dan target bisnis terancam.',
        recommendedAlternative: 'Authoritative Leadership atau Coaching (dengan akuntabilitas jelas).',
      },
      {
        situationTitle: 'Kondisi Krisis yang Membutuhkan Arah Tegas & Cepat',
        characteristics:
          'Situasi mendesak di mana tim membutuhkan keputusan cepat dan instruksi terstruktur.',
        whyLessSuitable:
          'Terlalu fokus menjaga perasaan semua orang menunda tindakan penyelamatan yang diperlukan.',
        negativeImpact: 'Tim menjadi bingung mengenai prioritas mana yang harus dieksekusi dulu.',
        performanceRisk: 'Penanganan masalah terlambat dan dampak bisnis membesar.',
        recommendedAlternative: 'Authoritative Leadership atau Coercive Leadership.',
      },
    ],
    underPressure: {
      conceptualDisclaimer:
        'Perilaku di bawah tekanan berikut merupakan kemungkinan respons yang dapat terjadi pada gaya Affiliative, bukan kepastian mutlak bagi setiap individu.',
      possibleResponses: [
        'Cenderung menghindari konfrontasi yang diperlukan dan menunda pembicaraan sulit mengenai kinerja.',
        'Berpotensi mengambil alih beban pekerjaan tim demi "menyelamatkan" perasaan tim hingga pemimpin sendiri kelelahan (burnout).',
        'Memberikan pujian atau persetujuan semu demi meredam ketegangan, meski hasil kerja belum memenuhi standar.',
      ],
      behavioralShifts:
        'Empati sehat berpotensi bergeser menjadi sikap terlalu permisif (over-accommodating) yang mengaburkan standar profesional.',
      relationshipRisks:
        'Munculnya rasa frustrasi pada anggota tim berkinerja tinggi yang merasa beban tidak dibagi secara adil.',
      communicationDecisionPitfalls:
        'Pesan korektif disampaikan terlalu samar sehingga anggota tim tidak sadar bahwa ada hal mendesak yang harus segera diperbaiki.',
      selfRegulationStrategies: [
        'Ingatkan diri bahwa memberi umpan balik jujur dan jelas adalah bentuk kepedulian profesional, bukan tindakan kejam.',
        'Latih pemisahan antara "empati kepada manusia" dan "ketegasan pada standar kerja".',
        'Gunakan data kinerja objektif sebagai pijakan percakapan sulit agar diskusi tetap adil dan tenang.',
      ],
      maintainingObjectivityAndIntegrity:
        'Integritas menuntut pemimpin tetap adil menilai kontribusi berdasarkan standar yang sama bagi seluruh tim, tanpa pilih kasih karena kedekatan personal.',
      adaptingStyleWhenSituationChanges:
        'Saat harmoni tim sudah pulih, pemimpin perlu segera memadukan gaya Authoritative untuk memperjelas arah target atau Coaching untuk meningkatkan kapabilitas.',
      pressureScenario: {
        situation:
          'Simulasi Pembelajaran: Kualitas output satu anggota tim terus menurun menjelang akhir kuartal, namun karyawan tersebut sedang tampak lelah dan sensitif.',
        recommendedAction:
          'Manager tetap mendengarkan kondisi karyawan dengan empati, namun tidak membatalkan standar target; manager menyepakati rencana perbaikan konkret per tiga hari dan membagi prioritas kerja secara objektif.',
      },
    },
    swotAnalysis: {
      strengths: [
        'Membangun kepercayaan, loyalitas, dan rasa aman psikologis secara cepat.',
        'Efektif meredakan ketegangan dan menyatukan kembali tim setelah konflik atau krisis.',
        'Meningkatkan fleksibilitas dan keterbukaan komunikasi antaranggota.',
      ],
      weaknesses: [
        'Jika digunakan sendirian tanpa standar tegas, kinerja yang buruk bisa dibiarkan tanpa koreksi.',
        'Keputusan sulit berisiko tertunda demi menghindari ketidaknyamanan emosional.',
        'Anggota tim bisa kurang memahami arah target strategis jika hanya menerima dorongan emosional.',
      ],
      opportunities: [
        'Situasi pasca-restrukturisasi, perubahan tim besar, atau kelelahan kerja kolektif.',
        'Momen ketika tim baru terbentuk dan membutuhkan rasa saling percaya sebagai fondasi kolaborasi.',
        'Kesempatan mengombinasikan Affiliative sebagai perekat hubungan dengan Authoritative sebagai pengarah kinerja.',
      ],
      strengthsVsOpportunitiesNote:
        'Strengths adalah kapabilitas internal gaya ini dalam membangun kedekatan, sedangkan Opportunities adalah kondisi eksternal (konflik, kelelahan tim, pasca-krisis) di mana kedekatan tersebut memulihkan daya kerja tim.',
    },
    comparisonSummary: {
      mainFocus: 'Harmoni tim, empati, dan ikatan emosional',
      communicationApproach: 'Hangat, suportif, penuh apresiasi, mendengarkan dengan empati',
      decisionMakingApproach: 'Mempertimbangkan dampak emosional dan kenyamanan tim',
      teamMotivation: 'Rasa diterima, dihargai secara personal, dan suasana kerja yang aman',
      idealSituation: 'Memulihkan kepercayaan, meredakan konflik, membangun kekompakan pasca-stres',
      potentialRisk: 'Standar kinerja melemah dan kritik konstruktif sering tertunda',
    },
    inlineSources: [
      'Goleman, D. (2000). Leadership That Gets Results. Harvard Business Review.',
      'BINUS University (2017). 6 Leadership Style; & BINUS University (2019). 6 Managerial Leadership Styles.',
    ],
  },
];
