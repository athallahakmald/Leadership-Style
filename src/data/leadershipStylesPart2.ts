import {LeadershipStyleModule} from '../types/leadership';

export const LEADERSHIP_STYLES_PART_2: LeadershipStyleModule[] = [
  {
    id: 'democratic',
    order: 4,
    name: 'Democratic Leadership',
    tagline: '"What do you think?"',
    indonesianSubtitle: 'Kepemimpinan Partisipatif dan Konsensus',
    shortSummary:
      'Mengundang partisipasi aktif tim dalam merumuskan gagasan dan keputusan untuk membangun rasa memiliki, komitmen, dan inovasi bersama.',
    climateImpact: {
      overallEffect: 'Memberikan dampak positif terhadap rasa memiliki dan fleksibilitas',
      golemanNote:
        'Dalam kajian Goleman (2000), gaya Democratic memperkuat komitmen melalui keterlibatan nyata anggota tim, sangat efektif saat pemimpin membutuhkan masukan segar dari tim yang kompeten, namun kurang cocok untuk situasi darurat berkecepatan tinggi.',
    },
    theme: {
      accentHex: '#6D28D9',
      textClass: 'text-violet-700',
      softBgClass: 'bg-violet-50',
      borderClass: 'border-violet-200',
      solidBgClass: 'bg-violet-700',
      hoverBgClass: 'hover:bg-violet-800',
      ringClass: 'focus-visible:ring-violet-600',
    },
    definition: {
      summary:
        'Democratic Leadership adalah gaya kepemimpinan yang melibatkan anggota tim secara aktif dalam proses diskusi, pemecahan masalah, dan pengambilan keputusan. Pemimpin berperan sebagai fasilitator yang menghimpun perspektif beragam sebelum menyepakati arah tindakan.',
      corePrinciple:
        'Prinsip dasarnya adalah kepemilikan bersama melalui partisipasi (buy-in through participation): orang cenderung lebih berkomitmen menjalankan keputusan yang ikut mereka bentuk.',
      primaryOrientation:
        'Orientasi utama pemimpin adalah kolaborasi setara, konsensus yang sehat, kualitas gagasan kolektif, dan keadilan suara.',
      objective:
        'Tujuan pendekatan ini adalah menghasilkan keputusan yang lebih matang melalui sudut pandang multidisiplin sekaligus membangun tanggung jawab bersama.',
      relationshipImpact:
        'Membangun relasi kolegial dan saling menghargai kecerdasan tim; anggota merasa suara dan keahlian profesionalnya diakui.',
    },
    characteristics: {
      behaviorPattern:
        'Pemimpin terbuka terhadap berbagai opini, terampil memfasilitasi diskusi terstruktur, dan tidak memaksakan pendapat pribadi di awal rapat.',
      givingDirection:
        'Arahan dirumuskan dalam bentuk pertanyaan pemantik dan kerangka masalah yang mengajak tim berkontribusi solusi.',
      managingTeam:
        'Mengelola tim melalui forum diskusi berkala, pemungutan pendapat yang adil, serta pembagian peran berdasarkan kesepakatan.',
      teamInvolvement:
        'Sangat tinggi—anggota tim terlibat sejak tahap perumusan masalah, penyusunan opsi, hingga penetapan rencana aksi.',
      targetVsInterpersonal:
        'Menjaga keseimbangan antara pencapaian tujuan realistis dan penghormatan terhadap partisipasi setiap anggota tim.',
      supervisionAndFeedback:
        'Pengawasan dilakukan melalui evaluasi berkala bersama tim. Feedback berjalan dua arah, termasuk keterbukaan pemimpin menerima masukan dari tim.',
      workplaceExamples: [
        'Menggelar sesi curah pendapat lintas divisi (Creative, Marketing, Technology) untuk menentukan fitur unggulan kampanye kuartal depan.',
        'Meminta tim Operations mengusulkan perbaikan alur kerja harian sebelum menetapkan SOP baru.',
        'Melakukan voting terstruktur berbasis kriteria objektif untuk memilih alternatif konsep acara korporat.',
      ],
    },
    communication: {
      deliveringInstructions:
        'Diawali dengan pemaparan konteks masalah, dilanjutkan dengan undangan terbuka untuk merumuskan langkah eksekusi bersama.',
      givingFeedback:
        'Feedback diberikan secara dialogis, mengajak anggota tim ikut menilai apa yang sudah berjalan baik dan apa yang perlu diperbaiki.',
      listeningToOpinions:
        'Mendengarkan secara aktif, merangkum poin penting dari berbagai peserta rapat, dan memastikan anggota yang pendiam mendapat giliran bicara.',
      settingExpectations:
        'Ekspektasi disepakati bersama dalam forum sehingga setiap anggota memahami standar dan tanggung jawab masing-masing.',
      handlingDisagreements:
        'Perbedaan pendapat dipandang sebagai sumber kekayaan perspektif yang diolah menggunakan data dan prioritas bersama.',
      samplePhrases: [
        {
          context: 'Inovasi Produk & Lintas Divisi',
          phrase:
            '"Kita perlu meningkatkan keterlibatan pengguna pada platform baru. Menurut tim Technology, Marketing, dan Creative, fitur atau pengalaman apa yang paling realistis kita uji dalam 6 minggu ke depan?"',
        },
        {
          context: 'Menyamakan Persepsi Perbedaan Opini',
          phrase:
            '"Saya melihat ada dua pendekatan kuat dari tim. Mari kita petakan kelebihan dan risiko masing-masing terhadap anggaran serta jadwal rilis sebelum kita putuskan."',
        },
        {
          context: 'Meminta Masukan Perbaikan Proses',
          phrase:
            '"Sebelum SOP persetujuan konten ini kita sahkan, bagian mana yang menurut kalian paling berpotensi menghambat kerja di lapangan?"',
        },
      ],
    },
    problemSolving: {
      problemIdentification:
        'Masalah diidentifikasi bersama tim agar gejala dan akar masalah terlihat dari berbagai sudut pandang (teknis, bisnis, operasional).',
      informationGathering:
        'Setiap bagian menyampaikan data lapangan dan kendala spesifik sehingga tidak ada titik buta.',
      teamInvolvementLevel: 'Sangat tinggi di seluruh tahapan analisis hingga penyusunan rencana aksi.',
      alternativeSolutions:
        'Menghasilkan beragam alternatif solusi melalui brainstorming terstruktur dan evaluasi pro-kontra bersama.',
      correctiveAction:
        'Keputusan korektif dipilih berdasarkan konsensus terbobot atau kesepakatan rasional paling solid.',
      evaluation:
        'Dievaluasi melalui tinjauan pasca-implementasi bersama tim untuk menilai efektivitas solusi.',
      caseSimulation: {
        title: 'Simulasi Pembelajaran: Kolaborasi Proyek Lintas Divisi',
        divisionContext:
          'Lintas Divisi (Marketing, Creative, Technology, Operations, Corporate Communication — Simulasi Kasus Korporat)',
        scenario:
          'Proyek peluncuran microsite kampanye korporat berisiko molor karena masing-masing divisi memiliki definisi "siap tayang" dan jadwal revisi yang saling bertabrakan.',
        steps: [
          'Membuka forum lintas wakil: Manager memfasilitasi pertemuan 45 menit dan meminta setiap divisi memaparkan ketergantungan kerja mereka.',
          'Identifikasi titik macet bersama: Tim menemukan bahwa keterlambatan muncul akibat perubahan materi kreatif di saat tim Technology sudah membekukan kode.',
          'Merumuskan opsi solusi: Peserta mengusulkan sistem dua tahap (materi final lebih awal dan komponen dinamis melalui CMS).',
          'Menetapkan kesepakatan: Seluruh perwakilan menyetujui jadwal cut-off baru dan menunjuk satu PIC koordinasi harian.',
        ],
      },
    },
    decisionMaking: {
      decisionOwner:
        'Dibagi bersama antara pemimpin dan tim melalui konsensus atau masukan mayoritas yang terinformasi.',
      teamInvolvement: 'Sangat tinggi dalam memengaruhi isi keputusan final.',
      requiredInformation:
        'Pandangan lintas fungsi, kelayakan teknis dari pelaksana langsung, serta risiko operasional yang dirasakan tim.',
      decisionSpeed:
        'Relatif lebih lambat dibanding gaya direktif karena memerlukan waktu diskusi dan penyelarasan suara.',
      riskConsideration:
        'Risiko kebuntuan rapat (endless meetings) jika tidak ada batasan waktu atau kriteria pengambil keputusan akhir.',
      consultationOrDelegation:
        'Sangat efektif untuk keputusan yang membutuhkan komitmen jangka panjang dan keahlian beragam, namun pemimpin tetap wajib mengambil keputusan akhir bila konsensus buntu.',
      corporateExample: {
        title: 'Simulasi Pembelajaran: Pemilihan Sistem Kerja Kolaboratif Baru',
        context:
          'Tim Creative dan Marketing perlu memilih satu platform manajemen aset dan jadwal kampanye agar koordinasi tidak lagi tercecer di banyak pesan singkat.',
        decisionProcess:
          'Manager meminta tiga perwakilan menguji dua kandidat alat selama sepekan, memaparkan temuan plus-minus dalam rapat tim, lalu memfasilitasi pengambilan keputusan bersama berdasarkan kemudahan pakai dan biaya.',
      },
    },
    teamMotivation: {
      motivationNote:
        'Tidak semua anggota tim nyaman dengan rapat diskusi panjang; anggota tim senior dan kolaboratif umumnya sangat termotivasi oleh gaya Democratic, sedangkan anggota yang menginginkan kepastian cepat mungkin membutuhkan pemimpin menegaskan keputusan akhir.',
      motivatingFactors: [
        'Rasa dihargai karena ide dan keahliannya benar-benar memengaruhi arah pekerjaan.',
        'Transparansi keputusan yang menumbuhkan rasa keadilan dalam tim.',
        'Rasa memiliki (ownership) yang tinggi terhadap keberhasilan proyek bersama.',
      ],
      appreciationForm:
        'Mengakui secara terbuka pemilik gagasan dalam rapat dan memberi kesempatan mereka memimpin implementasi idenya.',
      buildingTrust:
        'Menunjukkan bahwa masukan tim tidak hanya didengar sebagai formalitas, melainkan sungguh dipertimbangkan dalam keputusan nyata.',
      increasingEngagement:
        'Menunjuk anggota tim secara bergilir menjadi fasilitator sesi perbaikan proses atau pemilik inisiatif inovasi.',
      sustainingMorale:
        'Menjaga semangat tim melalui rasa kebersamaan bahwa tantangan diselesaikan secara kolektif, bukan dipikul sendiri.',
      growthAndChallenge:
        'Melatih anggota tim berpikir strategis lintas fungsi dan mempertimbangkan sudut pandang divisi lain.',
      managerActionExample:
        'Sebelum menetapkan target kuartalan tim, seorang manager membuka sesi lokakarya 60 menit untuk menguji kelayakan target dan menampung inisiatif efisiensi langsung dari para staf.',
    },
    lessSuitableSituations: [
      {
        situationTitle: 'Situasi Darurat yang Memerlukan Respons Instan',
        characteristics:
          'Gangguan sistem berat, krisis komunikasi publik yang berkembang per menit, atau tenggat kritis yang tidak bisa ditawar.',
        whyLessSuitable:
          'Proses diskusi dan pencarian konsensus memakan waktu berharga saat keputusan cepat dibutuhkan.',
        negativeImpact: 'Tim bisa cemas karena tidak ada yang segera mengambil komando arah.',
        performanceRisk: 'Kerugian bisnis atau eskalasi krisis terjadi sebelum rapat selesai.',
        recommendedAlternative: 'Coercive Leadership atau Authoritative Leadership.',
      },
      {
        situationTitle: 'Tim Baru / Belum Memiliki Kompetensi atau Informasi Memadai',
        characteristics:
          'Sebagian besar anggota tim masih junior, baru bergabung, atau belum memahami konteks bisnis dan teknis.',
        whyLessSuitable:
          'Menanyakan "Menurut kalian bagaimana?" kepada tim yang belum siap justru memicu kebingungan dan solusi tidak tepat.',
        negativeImpact: 'Anggota tim merasa dilepas tanpa bimbingan dan cemas berbuat salah.',
        performanceRisk: 'Kualitas keputusan rendah dan waktu terbuang pada diskusi tanpa dasar kuat.',
        recommendedAlternative: 'Coaching Leadership atau Authoritative Leadership.',
      },
    ],
    underPressure: {
      conceptualDisclaimer:
        'Respons di bawah tekanan menggambarkan potensi risiko perilaku jika gaya ini menghadapi tekanan tinggi, bukan kepastian sifat setiap pemimpin.',
      possibleResponses: [
        'Menggelar rapat beruntun tanpa keputusan konkret karena takut mengambil risiko jika ada pihak yang tidak setuju.',
        'Menghindari tanggung jawab keputusan akhir dengan bersembunyi di balik istilah "menunggu konsensus tim".',
        'Terlalu banyak berkompromi sehingga menghasilkan solusi tengah yang tumpul dan lambat.',
      ],
      behavioralShifts:
        'Keterbukaan kolaboratif dapat berubah menjadi keragu-raguan manajerial (analysis paralysis).',
      relationshipRisks:
        'Tim menjadi lelah mengikuti terlalu banyak rapat tanpa kejelasan arah dan meragukan ketegasan pemimpin.',
      communicationDecisionPitfalls:
        'Keputusan tertunda melewati tenggat kritis atau menyisakan ketidakjelasan siapa yang bertanggung jawab penuh atas hasil akhir.',
      selfRegulationStrategies: [
        'Tetapkan batas waktu diskusi (time-boxing) yang jelas di awal setiap rapat.',
        'Bedakan antara "meminta masukan" (consultative) dan "harus sepakat 100%" (consensus)—pemimpin tetap pengambil keputusan akhir.',
        'Siapkan kriteria objektif sebelum diskusi agar keputusan cepat tercapai jika opini terbelah.',
      ],
      maintainingObjectivityAndIntegrity:
        'Menjaga integritas berarti berani mengambil keputusan yang tidak populer setelah mendengarkan semua suara secara adil, dan bertanggung jawab penuh atas pilihan tersebut.',
      adaptingStyleWhenSituationChanges:
        'Ketika waktu semakin sempit dan diskusi mulai berputar di tempat, pemimpin harus tegas beralih ke Authoritative untuk mengunci arah atau Coercive jika bersifat darurat.',
      pressureScenario: {
        situation:
          'Simulasi Pembelajaran: Tiga hari sebelum peluncuran program baru, dua tim teknis masih berdebat soal pilihan arsitektur integrasi dan saling menunggu kompromi.',
        recommendedAction:
          'Manager menutup perdebatan terbuka dalam 20 menit setelah mendengar argumen inti masing-masing, menentukan satu opsi yang paling aman untuk tenggat rilis, dan menugaskan dokumentasi perbaikan untuk fase berikutnya.',
      },
    },
    swotAnalysis: {
      strengths: [
        'Membangun rasa memiliki, tanggung jawab kolektif, dan komitmen tinggi terhadap eksekusi.',
        'Menghasilkan gagasan lebih kaya karena menggabungkan sudut pandang multidisiplin.',
        'Mengasah kemampuan berpikir kritis dan kepercayaan diri anggota tim.',
      ],
      weaknesses: [
        'Proses pengambilan keputusan cenderung memakan waktu lebih lama.',
        'Kurang efektif pada situasi krisis atau tim dengan kompetensi awal yang belum memadai.',
        'Berisiko memicu rapat berkepanjangan tanpa keputusan jika fasilitasi kurang disiplin.',
      ],
      opportunities: [
        'Proyek kolaborasi lintas divisi yang menuntut kesepakatan tata kerja bersama.',
        'Kondisi ketika tim memiliki keahlian teknis lebih rinci daripada pemimpin dalam bidang spesifik.',
        'Kesempatan memadukan Democratic untuk menggali solusi lalu Authoritative untuk mengunci arah akhir.',
      ],
      strengthsVsOpportunitiesNote:
        'Strengths mencerminkan daya gaya Democratic dalam menumbuhkan buy-in dan ide kolektif, sedangkan Opportunities menyoroti situasi lintas fungsi atau kebutuhan inovasi di mana kekuatan tersebut menghasilkan nilai maksimal.',
    },
    comparisonSummary: {
      mainFocus: 'Partisipasi tim, kolaborasi gagasan, dan konsensus',
      communicationApproach: 'Dialogis, terbuka, memfasilitasi banyak sudut pandang',
      decisionMakingApproach: 'Berbasis masukan tim dan kesepakatan bersama dengan batas waktu',
      teamMotivation: 'Rasa memiliki dan pengakuan bahwa suara tim memengaruhi keputusan',
      idealSituation: 'Inovasi, pemecahan masalah kompleks, proyek lintas divisi, tim senior',
      potentialRisk: 'Keputusan lambat, rapat berkepanjangan, atau kurang tegas saat krisis',
    },
    inlineSources: [
      'Goleman, D. (2000). Leadership That Gets Results. Harvard Business Review.',
      'BINUS University (2017). 6 Leadership Style; & BINUS University (2019). 6 Managerial Leadership Styles.',
    ],
  },
  {
    id: 'pacesetting',
    order: 5,
    name: 'Pacesetting Leadership',
    tagline: '"Do as I do, now."',
    indonesianSubtitle: 'Kepemimpinan Berbasis Standar Tinggi dan Keteladanan Cepat',
    shortSummary:
      'Menetapkan standar keunggulan kerja yang sangat tinggi dan memberi contoh langsung dengan kecepatan tinggi—efektif bagi tim ahli yang sudah termotivasi.',
    climateImpact: {
      overallEffect: 'Sering berdampak negatif terhadap iklim kerja jika dipakai berlebihan',
      golemanNote:
        'Dalam riset Goleman (2000), Pacesetting yang diterapkan terus-menerus sering menurunkan fleksibilitas dan rasa memiliki karena standar pemimpin terasa sulit dikejar, namun sangat ampuh untuk mendongkrak hasil cepat bersama tim yang sudah sangat kompeten.',
    },
    theme: {
      accentHex: '#B45309',
      textClass: 'text-amber-700',
      softBgClass: 'bg-amber-50',
      borderClass: 'border-amber-200',
      solidBgClass: 'bg-amber-700',
      hoverBgClass: 'hover:bg-amber-800',
      ringClass: 'focus-visible:ring-amber-600',
    },
    definition: {
      summary:
        'Pacesetting Leadership adalah gaya kepemimpinan di mana pemimpin menetapkan standar performa yang sangat tinggi, bekerja dengan kecepatan dan kualitas prima, serta mengharapkan anggota tim menyamai standar tersebut secara mandiri dan cepat.',
      corePrinciple:
        'Prinsip dasarnya adalah keteladanan keunggulan (leading by high-standard example): pemimpin tidak meminta tim melakukan hal yang tidak sanggup ia contohkan sendiri dengan standar tinggi.',
      primaryOrientation:
        'Orientasi utama pemimpin adalah kualitas hasil terbaik, kecepatan eksekusi, efisiensi tinggi, dan pencapaian target ambisius.',
      objective:
        'Tujuan pendekatan ini adalah mendorong tim berpengalaman mencapai hasil luar biasa dalam tenggat waktu yang ketat.',
      relationshipImpact:
        'Dapat membangkitkan rasa hormat dari profesional berprestasi tinggi, tetapi berisiko membuat anggota tim lain merasa tertekan, kurang dibimbing, atau khawatir tidak pernah cukup baik di mata pemimpin.',
    },
    characteristics: {
      behaviorPattern:
        'Pemimpin berorientasi hasil sangat tinggi, sangat detail pada kualitas, bekerja cepat, dan sering langsung turun tangan mengerjakan tugas sulit ketika melihat progres lambat.',
      givingDirection:
        'Arahan sering diberikan lewat contoh kerja pribadi atau ekspektasi hasil akhir yang tinggi, dengan asumsi tim sudah tahu cara mengejarnya.',
      managingTeam:
        'Cenderung memberi tugas menantang kepada orang yang cepat tangkap dan mengganti penugasan dengan cepat jika melihat seseorang tertinggal.',
      teamInvolvement:
        'Anggota tim diharapkan bekerja mandiri pada level tinggi; sedikit waktu disisihkan untuk proses belajar yang lambat.',
      targetVsInterpersonal:
        'Fokus pada kesempurnaan target dan kecepatan eksekusi jauh lebih kuat daripada pembahasan dinamika emosional tim.',
      supervisionAndFeedback:
        'Pengawasan ketat pada hasil akhir dan akurasi detail. Feedback lebih banyak menyoroti kekurangan dari standar ideal ketimbang pujian atas proses.',
      workplaceExamples: [
        'Lead engineer ikut menulis modul kode inti dengan standar tinggi untuk mengejar rilis produk sebelum jadwal peluncuran besar.',
        'Creative director memberikan contoh standar kualitas desain kampanye dan mengharapkan seluruh desainer langsung menyamai standar tersebut.',
        'Manager menuntut laporan evaluasi kampanye selesai dengan akurasi data tinggi dalam beberapa jam menjelang rapat direksi.',
      ],
    },
    communication: {
      deliveringInstructions:
        'Cepat, ringkas, fokus pada standar kualitas akhir dan tenggat waktu ketat dengan ekspektasi kemandirian penuh.',
      givingFeedback:
        'Tajam, fokus pada celah kualitas (gap to excellence), dan langsung menuntut perbaikan segera.',
      listeningToOpinions:
        'Terbuka pada ide yang langsung meningkatkan kualitas atau kecepatan; kurang sabar terhadap alasan keterlambatan.',
      settingExpectations:
        'Ekspektasi ditetapkan pada tingkat keunggulan maksimal ("best-in-class") dengan toleransi kesalahan rendah.',
      handlingDisagreements:
        'Berargumentasi berbasis standar teknis terbaik, kecepatan, dan bukti hasil nyata.',
      samplePhrases: [
        {
          context: 'Target Tinggi Tim Berpengalaman',
          phrase:
            '"Kita punya waktu lima hari sebelum presentasi final klien utama. Saya sudah kirim kerangka tolok ukur kualitasnya—pastikan setiap bagian memenuhi level detail tersebut."',
        },
        {
          context: 'Standar Kualitas Teknis',
          phrase:
            '"Kecepatan respons halaman ini belum sesuai standar kita. Tolong optimasi query-nya sesuai pola yang sudah saya contohkan di modul utama sebelum pukul 16.00."',
        },
        {
          context: 'Penyelarasan Tenggat Ketat',
          phrase:
            '"Fokus kita hari ini adalah kualitas tanpa cacat. Jika ada kendala yang membuat kalian tidak bisa mencapai standar ini tepat waktu, beri tahu saya maksimal dua jam dari sekarang."',
        },
      ],
    },
    problemSolving: {
      problemIdentification:
        'Cepat mendeteksi penurunan kualitas detail, keterlambatan ritme kerja, atau ketidakefisienan alur eksekusi.',
      informationGathering:
        'Memeriksa langsung hasil kerja nyata (dokumen, kode, materi desain) untuk menemukan letak cacat kualitas.',
      teamInvolvementLevel:
        'Menengah ke rendah—pemimpin cenderung cepat merumuskan perbaikan sendiri jika tim terlihat lambat.',
      alternativeSolutions:
        'Memilih metode tercepat dan paling teruji yang memberikan kualitas tertinggi.',
      correctiveAction:
        'Langsung memperbaiki atau memberi contoh konkret hasil yang benar agar segera ditiru tim.',
      evaluation:
        'Diukur ketat berdasarkan perbandingan hasil aktual terhadap standar kualitas ideal dan ketepatan waktu.',
      caseSimulation: {
        title: 'Simulasi Pembelajaran: Keterlambatan Materi Kampanye Menjelang Rilis',
        divisionContext: 'Divisi Creative & Brand Campaign (Simulasi Kasus Korporat)',
        scenario:
          'Tim Creative terlambat dua hari menyelesaikan paket materi kampanye digital, sementara kualitas draf awal masih di bawah standar brand sehingga mengancam jadwal pemasangan iklan.',
        steps: [
          'Audit langsung kualitas: Manager memeriksa tiga aset utama dan menandai secara presisi bagian tata letak dan pesan yang harus diperbaiki.',
          'Memberi contoh tolok ukur: Manager menyusun satu template acuan final dalam 45 menit agar desainer tidak menebak-nebak standar yang diharapkan.',
          'Pembagian ulang tugas cepat: Aset dipecah ke anggota tim paling berpengalaman dengan target checkpoint tiap setengah hari.',
          'Evaluasi pasca-rilis: Setelah kampanye tayang tepat waktu, manager mengganti pendekatan ke Coaching untuk melatih anggota yang sempat tertinggal.',
        ],
      },
    },
    decisionMaking: {
      decisionOwner:
        'Pemimpin menetapkan standar akhir dan keputusan koreksi kualitas; tim diberi ruang selama memenuhi ritme dan standar tersebut.',
      teamInvolvement: 'Terbatas pada anggota tim yang telah membuktikan kompetensi tinggi.',
      requiredInformation:
        'Tolok ukur kualitas terbaik, metrik kecepatan eksekusi, dan kapasitas aktual individu.',
      decisionSpeed: 'Sangat cepat karena tidak menunggu konsensus berlarut-larut.',
      riskConsideration:
        'Berisiko mengabaikan kelelahan tim atau mengambil alih terlalu banyak pekerjaan sehingga pemimpin sendiri menjadi bottleneck.',
      consultationOrDelegation:
        'Dapat mendelegasikan secara penuh hanya kepada performer terbaik, namun cenderung menarik kembali tugas jika kualitas awal dirasa kurang.',
      corporateExample: {
        title: 'Simulasi Pembelajaran: Penetapan Standar Peluncuran Produk Digital',
        context:
          'Tim produk senior harus menuntaskan fitur unggulan dalam sprint dua minggu untuk kebutuhan mitra strategis.',
        decisionProcess:
          'Manager menetapkan standar kinerja minimum tanpa kompromi, langsung memangkas fitur tambahan yang tidak kritis, dan memberi contoh standar dokumentasi pengujian agar seluruh tim bergerak dengan ritme seragam.',
      },
    },
    teamMotivation: {
      motivationNote:
        'Gaya Pacesetting memacu karyawan yang kompetitif, mandiri, dan menyukai tantangan prestasi tinggi, tetapi dapat melemahkan karyawan yang masih belajar atau membutuhkan dukungan emosional dan arahan bertahap.',
      motivatingFactors: [
        'Tantangan meraih standar prestasi tinggi bersama rekan kerja yang sama-sama kompeten.',
        'Kebanggaan menghasilkan karya berkualitas unggul dalam waktu cepat.',
        'Keteladanan nyata bahwa pemimpin ikut bekerja keras di garis depan.',
      ],
      appreciationForm:
        'Pengakuan profesional atas keunggulan kualitas karya serta kepercayaan menangani proyek prestisius berikutnya.',
      buildingTrust:
        'Kepercayaan terbentuk ketika pemimpin menunjukkan kompetensi nyata, adil dalam menuntut standar, dan menghargai pencapaian tim.',
      increasingEngagement:
        'Memberikan tantangan otonomi dengan standar jelas kepada talenta berkinerja tinggi.',
      sustainingMorale:
        'Penting untuk secara sadar memberi jeda pemulihan setelah sprint target tinggi agar tim tidak mengalami kejenuhan kronis.',
      growthAndChallenge:
        'Mendorong anggota tim menaikkan batas kemampuan profesional mereka melampaui standar rata-rata.',
      managerActionExample:
        'Seorang manager tim analis data memberikan tantangan target pelaporan cepat selama sepekan kepada dua analis senior, lalu secara khusus memuji ketajaman hasil mereka dan memberi waktu pemulihan setelah presentasi selesai.',
    },
    lessSuitableSituations: [
      {
        situationTitle: 'Membimbing Karyawan Baru atau yang Sedang Berkembang',
        characteristics:
          'Anggota tim belum menguasai keterampilan teknis dasar atau masih membutuhkan panduan langkah demi langkah.',
        whyLessSuitable:
          'Menuntut mereka langsung menyamai kecepatan ahli membuat mereka kewalahan dan takut bertanya.',
        negativeImpact: 'Rasa percaya diri hancur, tingkat stres tinggi, dan muncul kesalahan tersembunyi.',
        performanceRisk: 'Karyawan gagal berkembang dan berpotensi mengundurkan diri lebih awal.',
        recommendedAlternative: 'Coaching Leadership.',
      },
      {
        situationTitle: 'Kondisi Tim yang Sudah Mengalami Kelelahan Kerja (Burnout)',
        characteristics:
          'Tim baru saja menyelesaikan proyek berat beruntun dengan energi emosional dan fisik yang terkuras.',
        whyLessSuitable:
          'Mendorong standar kecepatan tinggi terus-menerus tanpa jeda mempercepat kelelahan kolektif.',
        negativeImpact: 'Menurunnya moral, sinisme, dan absensi atau turnover talenta kunci.',
        performanceRisk: 'Penurunan produktivitas jangka panjang akibat kelelahan.',
        recommendedAlternative: 'Affiliative Leadership atau Authoritative Leadership.',
      },
    ],
    underPressure: {
      conceptualDisclaimer:
        'Pola respons berikut merupakan kemungkinan reaksi ketika pemimpin berada dalam tekanan berat, bukan kepastian mutlak bagi setiap individu.',
      possibleResponses: [
        'Mengambil alih pekerjaan anggota tim secara langsung ("Biar saya saja yang kerjakan supaya cepat beres") alih-alih melatih mereka.',
        'Menjadi perfeksionis berlebihan hingga hal kecil menghambat penyelesaian tugas utama.',
        'Lupa memberikan instruksi jelas karena menganggap semua orang semestinya sudah tahu standar ideal di kepala pemimpin.',
      ],
      behavioralShifts:
        'Keteladanan berstandar tinggi berisiko bergeser menjadi standar mustahil yang membuat tim merasa selalu kurang.',
      relationshipRisks:
        'Anggota tim merasa tidak dipercaya, tidak dihargai proses belajarnya, dan menjauh secara emosional dari pemimpin.',
      communicationDecisionPitfalls:
        'Ekspektasi berubah-ubah sesuai standar perfeksionisme pemimpin tanpa penjelasan kriteria jelas, serta kelelahan pemimpin sendiri karena menumpuk semua tugas kritis.',
      selfRegulationStrategies: [
        'Sadari dorongan untuk merebut pekerjaan tim; tahan diri dan tanyakan: "Bagian mana yang sebenarnya hanya perlu arahan 5 menit agar dia bisa menuntaskannya?"',
        'Definisikan standar "cukup unggul untuk tujuan bisnis saat ini" agar tidak terjebak perfeksionisme yang merugikan jadwal.',
        'Jadwalkan apresiasi sadar setelah target tercapai sebelum menaikkan target berikutnya.',
      ],
      maintainingObjectivityAndIntegrity:
        'Menjaga integritas berarti menilai kinerja tim berdasarkan standar tertulis yang wajar dan disepakati, bukan membandingkan seluruh tim dengan kapasitas pribadi pemimpin secara tidak realistis.',
      adaptingStyleWhenSituationChanges:
        'Segera turunkan tempo setelah sprint selesai dan beralih ke Coaching untuk menaikkan kapabilitas tim atau Affiliative untuk pemulihan energi.',
      pressureScenario: {
        situation:
          'Simulasi Pembelajaran: Menjelang peluncuran proyek strategis, dua anggota tim menyerahkan draf laporan yang masih jauh dari standar ketelitian manager.',
        recommendedAction:
          'Alih-alih menulis ulang seluruh laporan sendiri hingga larut malam, manager meluangkan 15 menit menandai tiga prinsip perbaikan inti, meminta anggota tim merevisi dalam 2 jam, dan mengevaluasi hasilnya bersama.',
      },
    },
    swotAnalysis: {
      strengths: [
        'Mendorong standar kualitas unggulan dan eksekusi cepat secara konsisten.',
        'Efektif menumbuhkan kinerja puncak pada tim ahli yang sudah sangat termotivasi.',
        'Membangun kredibilitas pemimpin sebagai teladan kompetensi kerja nyata.',
      ],
      weaknesses: [
        'Jika diterapkan berkepanjangan, memicu kelelahan tim dan menurunkan rasa memiliki.',
        'Berisiko membuat pemimpin menjadi bottleneck karena terlalu sering mengambil alih pekerjaan.',
        'Kurang memberi ruang belajar bagi karyawan yang belum berpengalaman.',
      ],
      opportunities: [
        'Fase sprint jangka pendek dengan tim senior yang sudah solid dan memahami tugasnya.',
        'Momen menetapkan tolok ukur kualitas baru saat organisasi meluncurkan standar produk lebih tinggi.',
        'Kesempatan memadukan Pacesetting untuk menjaga mutu hasil dengan Coaching guna memperluas jumlah talenta berkinerja tinggi.',
      ],
      strengthsVsOpportunitiesNote:
        'Strengths adalah kemampuan internal gaya Pacesetting menetapkan tolok ukur cepat dan unggul, sedangkan Opportunities adalah momentum sprint bersama tim ahli atau peningkatan standar produk yang tepat untuk menerapkannya.',
    },
    comparisonSummary: {
      mainFocus: 'Standar keunggulan tinggi, kecepatan, dan keteladanan langsung',
      communicationApproach: 'Cepat, tajam pada detail kualitas, menuntut kemandirian tinggi',
      decisionMakingApproach: 'Cepat dan berpatokan pada tolok ukur mutu tertinggi',
      teamMotivation: 'Tantangan prestasi dan kebanggaan kerja (efektif bagi self-starter)',
      idealSituation: 'Target ketat bersama tim ahli yang sudah sangat kompeten dan termotivasi',
      potentialRisk: 'Burnout tim, micromanagement mutu, dan melemahnya kemandirian belajar',
    },
    inlineSources: [
      'Goleman, D. (2000). Leadership That Gets Results. Harvard Business Review.',
      'BINUS University (2017). 6 Leadership Style; & BINUS University (2019). 6 Managerial Leadership Styles.',
    ],
  },
  {
    id: 'coaching',
    order: 6,
    name: 'Coaching Leadership',
    tagline: '"Try this."',
    indonesianSubtitle: 'Kepemimpinan Pengembangan Potensi Jangka Panjang',
    shortSummary:
      'Menghubungkan aspirasi karier pribadi anggota tim dengan tujuan organisasi melalui dialog reflektif, umpan balik membangun, dan penugasan yang menumbuhkan kompetensi.',
    climateImpact: {
      overallEffect: 'Memberikan dampak positif kuat terhadap iklim kerja dan kapabilitas jangka panjang',
      golemanNote:
        'Menurut Goleman (2000), gaya Coaching paling jarang digunakan karena dianggap memakan waktu di tengah tekanan target harian, padahal berdampak sangat positif pada kinerja jangka panjang, loyalitas, dan kesiapan suksesi talenta.',
    },
    theme: {
      accentHex: '#0369A1',
      textClass: 'text-sky-700',
      softBgClass: 'bg-sky-50',
      borderClass: 'border-sky-200',
      solidBgClass: 'bg-sky-700',
      hoverBgClass: 'hover:bg-sky-800',
      ringClass: 'focus-visible:ring-sky-600',
    },
    definition: {
      summary:
        'Coaching Leadership adalah gaya kepemimpinan yang berfokus pada pengembangan kemampuan, pola pikir, dan potensi jangka panjang anggota tim. Pemimpin membantu individu mengenali kekuatan serta area pengembangannya, lalu menghubungkannya dengan sasaran kerja dan karier mereka.',
      corePrinciple:
        'Prinsip dasarnya adalah investasi kapabilitas manusia (developing people for tomorrow): meluangkan waktu hari ini untuk melatih orang agar esok hari mereka mampu berkinerja mandiri pada tingkat lebih tinggi.',
      primaryOrientation:
        'Orientasi utama pemimpin adalah pertumbuhan kompetensi individu, pembelajaran berkelanjutan, dan kesiapan peran masa depan.',
      objective:
        'Tujuan pendekatan ini adalah menciptakan karyawan yang tangguh, adaptif, percaya diri, dan siap menerima tanggung jawab kepemimpinan lebih besar.',
      relationshipImpact:
        'Menciptakan hubungan pendampingan (mentoring-coaching) yang penuh kepercayaan, terbuka terhadap kesalahan sebagai bahan belajar, dan mendorong pertumbuhan profesional.',
    },
    characteristics: {
      behaviorPattern:
        'Pemimpin sabar, reflektif, lebih banyak mengajukan pertanyaan pengembangan daripada langsung memberi jawaban jadi, serta konsisten memberi tantangan terukur.',
      givingDirection:
        'Arahan disertai diskusi tujuan belajar ("Keterampilan apa yang ingin kamu latih lewat proyek ini?") sebelum penugasan berjalan.',
      managingTeam:
        'Mengelola anggota tim berdasarkan peta kekuatan individu dan rencana pengembangan personal (individual development focus).',
      teamInvolvement:
        'Anggota tim didorong aktif mengevaluasi kinerjanya sendiri dan merumuskan langkah perbaikannya.',
      targetVsInterpersonal:
        'Mengintegrasikan pencapaian target kerja jangka menengah dengan pertumbuhan kompetensi dan aspirasi karier individu.',
      supervisionAndFeedback:
        'Pengawasan bersifat pendampingan berkala (check-in). Feedback spesifik, jujur mengenai celah kemampuan, namun selalu disertai langkah pengembangan.',
      workplaceExamples: [
        'Memberi kesempatan seorang senior officer memimpin rapat koordinasi lintas unit, lalu melakukan sesi debrief 15 menit setelahnya.',
        'Menggunakan pertanyaan reflektif ketika staf meminta solusi atas kendala klien agar ia terlatih menganalisis pilihannya sendiri.',
        'Menyusun penugasan proyek khusus untuk mengasah kesiapan karyawan berpotensi tinggi menuju peran first-level manager.',
      ],
    },
    communication: {
      deliveringInstructions:
        'Penugasan dibingkai sebagai kesempatan latihan dan pengembangan kapasitas, lengkap dengan ruang aman untuk mencoba.',
      givingFeedback:
        'Menggunakan umpan balik deskriptif berbasis perilaku dan dampaknya, lalu mengajak anggota tim merumuskan perbaikan.',
      listeningToOpinions:
        'Mendengarkan secara mendalam untuk memahami cara berpikir, keyakinan diri, dan hambatan kompetensi anggota tim.',
      settingExpectations:
        'Ekspektasi mencakup dua hal sekaligus: target hasil proyek dan target pembelajaran keterampilan baru.',
      handlingDisagreements:
        'Mengajak anggota tim melihat konsekuensi dari masing-masing pendekatan sebagai latihan pengambilan keputusan.',
      samplePhrases: [
        {
          context: 'Pengembangan Talenta Berpotensi Tinggi',
          phrase:
            '"Proyek lintas divisi bulan ini adalah kesempatan bagus untuk melatih kemampuan negosiasi kamu. Sebelum mulai, pendekatan apa yang menurutmu paling tepat dicoba pertama kali?"',
        },
        {
          context: 'Mendorong Pemecahan Masalah Mandiri',
          phrase:
            '"Dari dua alternatif solusi yang kamu sampaikan tadi, mana yang menurutmu paling tahan terhadap risiko jika anggaran dipangkas 20%, dan mengapa?"',
        },
        {
          context: 'Umpan Balik Pengembangan Pasca-Presentasi',
          phrase:
            '"Struktur datamu tadi sudah sangat rapi. Untuk sesi berikutnya, bagaimana cara kita meringkas tiga slide awal agar audiens eksekutif langsung menangkap intinya?"',
        },
      ],
    },
    problemSolving: {
      problemIdentification:
        'Mengidentifikasi masalah tidak hanya sebagai kendala proyek, tetapi juga sebagai sinyal kesenjangan keterampilan atau kepercayaan diri yang dapat dilatih.',
      informationGathering:
        'Mengajukan pertanyaan terbuka agar anggota tim menelusuri sendiri sumber masalah dan mengumpulkan data pendukungnya.',
      teamInvolvementLevel:
        'Anggota tim memegang peran utama menganalisis dan menyusun opsi solusi di bawah bimbingan pemimpin.',
      alternativeSolutions:
        'Menantang anggota tim menghasilkan minimal dua hingga tiga opsi solusi serta menimbang konsekuensinya.',
      correctiveAction:
        'Tindakan perbaikan dijalankan oleh anggota tim sendiri dengan rambu keselamatan yang disepakati.',
      evaluation:
        'Evaluasi menilai dua sisi: keberhasilan penyelesaian masalah saat ini dan peningkatan kemampuan anggota tim untuk menghadapi kasus serupa di masa depan.',
      caseSimulation: {
        title: 'Simulasi Pembelajaran: Coaching Karyawan Berpotensi Tinggi & Penurunan Performa',
        divisionContext: 'Divisi Talent & Operations (Simulasi Kasus Korporat)',
        scenario:
          'Seorang analis berpotensi tinggi disiapkan menjadi supervisor, namun belakangan menunjukkan penurunan inisiatif dan ragu mengambil keputusan ketika harus mengoordinasikan rekan lintas tim.',
        steps: [
          'Sesi dialog empat mata: Manager menanyakan pengalaman dan kekhawatiran karyawan tersebut secara terbuka tanpa langsung menghakimi penurunan performa.',
          'Memetakan akar celah: Teridentifikasi bahwa karyawan cemas terjadi konflik dengan mantan rekan sejawatnya saat ia harus memberi arahan.',
          'Kesepakatan latihan terarah ("Try this"): Manager menugaskannya memimpin satu proyek kecil selama dua minggu dengan teknik komunikasi asertif yang disiapkan bersama.',
          'Tinjauan reflektif: Setiap Jumat dilakukan evaluasi 20 menit mengenai apa yang berjalan baik dan penyesuaian pendekatan untuk pekan berikutnya.',
        ],
      },
    },
    decisionMaking: {
      decisionOwner:
        'Keputusan taktis didorong untuk diambil oleh anggota tim dengan pendampingan pemimpin sebagai sparring partner.',
      teamInvolvement: 'Sangat tinggi dalam melatih kemandirian pengambilan keputusan individu.',
      requiredInformation:
        'Analisis opsi dari anggota tim, kesiapan kompetensinya, serta batas risiko yang masih aman untuk pembelajaran.',
      decisionSpeed:
        'Cenderung lebih lambat karena menyisihkan ruang dialog, penggalian ide, dan refleksi pembelajaran.',
      riskConsideration:
        'Pemimpin menoleransi kesalahan belajar dalam batas aman (calculated learning risk), namun tetap menjaga pengaman agar kesalahan tidak merusak kepentingan kritis perusahaan.',
      consultationOrDelegation:
        'Sangat cocok untuk mendelegasikan keputusan bertahap guna memperluas kapasitas tim.',
      corporateExample: {
        title: 'Simulasi Pembelajaran: Pendelegasian Pengelolaan Vendor Acara',
        context:
          'Seorang staf senior perlu dilatih mengelola negosiasi anggaran vendor untuk acara peluncuran media.',
        decisionProcess:
          'Manager tidak mengambil keputusan harga langsung, melainkan meminta staf menyusun matriks perbandingan tiga vendor beserta batas negosiasi, membahas risikonya selama 20 menit, lalu memberi wewenang kepada staf tersebut untuk memutuskan dalam pagu anggaran yang disepakati.',
      },
    },
    teamMotivation: {
      motivationNote:
        'Coaching sangat memotivasi anggota tim yang ingin berkembang, belajar hal baru, dan melihat jalur karier yang jelas. Namun bagi karyawan yang sama sekali tidak berniat belajar atau menolak umpan balik, pendekatan Coaching membutuhkan kombinasi ketegasan standar terlebih dahulu.',
      motivatingFactors: [
        'Perhatian tulus pemimpin terhadap masa depan karier dan pertumbuhan pribadi anggota tim.',
        'Kesempatan mencoba peran baru yang menantang tanpa takut langsung dihakimi saat proses belajar.',
        'Rasa bangga ketika menyadari kemampuan diri meningkat nyata dari waktu ke waktu.',
      ],
      appreciationForm:
        'Mengakui perkembangan keterampilan spesifik ("Kemampuan kamu memfasilitasi rapat tadi jauh lebih terstruktur dibanding bulan lalu") dan memberi kepercayaan tanggung jawab lebih besar.',
      buildingTrust:
        'Menjaga kerahasiaan sesi coaching serta membuktikan bahwa pemimpin benar-benar meluangkan waktu untuk kesuksesan timnya.',
      increasingEngagement:
        'Menghubungkan tugas harian proyek dengan target pengembangan kompetensi yang diinginkan karyawan tersebut.',
      sustainingMorale:
        'Menjaga semangat saat performa sempat turun dengan membantu karyawan melihat progres belajar dan langkah perbaikan yang realistis.',
      growthAndChallenge:
        'Memberikan stretch assignments (penugasan menantang terukur) disertai pendampingan berkala.',
      managerActionExample:
        'Seorang first-level manager menyisihkan jadwal 30 menit setiap bulan khusus membahas rencana pengembangan keterampilan tiap anggota tim—terpisah dari rapat evaluasi target mingguan.',
    },
    lessSuitableSituations: [
      {
        situationTitle: 'Krisis Mendesak dengan Tenggat Waktu Sangat Sempit',
        characteristics:
          'Situasi darurat operasional atau kesalahan kritis yang harus dibereskan dalam hitungan menit atau jam.',
        whyLessSuitable:
          'Mengajukan pertanyaan reflektif saat sistem sedang bermasalah justru memperbesar kerugian.',
        negativeImpact: 'Tim bisa panik karena membutuhkan solusi cepat, bukan sesi pembelajaran.',
        performanceRisk: 'Penanganan darurat terlambat dan berdampak langsung pada bisnis.',
        recommendedAlternative: 'Coercive Leadership atau Pacesetting (sementara).',
      },
      {
        situationTitle: 'Anggota Tim Menolak Belajar atau Tidak Bersedia Berubah',
        characteristics:
          'Individu berulang kali menolak umpan balik, apatis, dan tidak menunjukkan kemauan memperbaiki kinerja.',
        whyLessSuitable:
          'Coaching hanya efektif jika pihak yang dibina memiliki kemauan belajar dan keterbukaan.',
        negativeImpact: 'Waktu dan energi pemimpin terkuras tanpa perubahan hasil nyata.',
        performanceRisk: 'Standar akuntabilitas tim terganggu karena kelonggaran berkepanjangan.',
        recommendedAlternative: 'Authoritative Leadership atau penegakan manajemen kinerja tegas.',
      },
    ],
    underPressure: {
      conceptualDisclaimer:
        'Respons di bawah tekanan berikut merupakan kemungkinan kecenderungan yang dapat terjadi, bukan kepastian perilaku setiap individu.',
      possibleResponses: [
        'Mengorbankan waktu sesi coaching terlebih dahulu saat beban target meningkat ("Nanti saja coaching-nya setelah proyek ini selesai").',
        'Berubah mendadak menjadi pemberi instruksi cepat (Coercive/Pacesetting) karena tidak sabar menunggu anggota tim menemukan jawabannya.',
        'Memberikan umpan balik yang terasa seperti interogasi atau ceramah panjang ketika kecewa terhadap hasil belajar tim.',
      ],
      behavioralShifts:
        'Kesabaran mendampingi dapat hilang saat tekanan target kuartalan meningkat, membuat karyawan merasa dukungan pemimpin tidak konsisten.',
      relationshipRisks:
        'Anggota tim ragu mencoba inisiatif baru karena khawatir jika hasilnya meleset saat pemimpin sedang sibuk, mereka akan langsung disalahkan.',
      communicationDecisionPitfalls:
        'Menunda umpan balik perbaikan hingga akhir periode evaluasi karena sibuk, sehingga kesalahan terlanjur membesar.',
      selfRegulationStrategies: [
        'Terapkan "micro-coaching" 5–10 menit di sela kesibukan agar komitmen pengembangan tetap berjalan tanpa mengganggu jadwal padat.',
        'Ketika merasa tidak sabar, tanyakan pada diri sendiri: "Apakah tugas ini cukup aman untuk dijadikan bahan belajar, atau benar-benar darurat?"',
        'Jaga nada suara tetap ingin tahu (curious), bukan menghakimi, saat meninjau kesalahan proses belajar.',
      ],
      maintainingObjectivityAndIntegrity:
        'Integritas dalam coaching menuntut pemimpin jujur menyampaikan standar kinerja yang belum tercapai, bukan membungkus kegagalan dengan pujian palsu, serta tidak memonopoli kredit atas hasil karya tim binaannya.',
      adaptingStyleWhenSituationChanges:
        'Dalam kondisi darurat nyata, katakan terus terang kepada tim: "Untuk 2 jam ini kita gunakan mode instruksi cepat agar sistem aman, besok kita evaluasi pembelajarannya bersama."',
      pressureScenario: {
        situation:
          'Simulasi Pembelajaran: Di tengah padatnya target pelaporan akhir bulan, seorang staf yang sedang dibina melakukan kesalahan analisis pada draf awal.',
        recommendedAction:
          'Manager menahan dorongan untuk mengambil alih seluruh pekerjaan; meluangkan 10 menit menunjukkan pola koreksi pada satu bagian sampel, lalu menugaskan staf memperbaikinya dalam satu jam agar proses belajar tetap utuh dan jadwal tetap terjaga.',
      },
    },
    swotAnalysis: {
      strengths: [
        'Membangun kapasitas jangka panjang tim dan menyiapkan kader pemimpin masa depan.',
        'Meningkatkan kepercayaan diri, kemandirian berpikir, dan loyalitas talenta kunci.',
        'Menciptakan umpan balik yang konstruktif serta budaya belajar berkelanjutan.',
      ],
      weaknesses: [
        'Membutuhkan investasi waktu dan kesabaran pemimpin di tengah kesibukan operasional.',
        'Tidak efektif untuk krisis berkecepatan sangat tinggi.',
        'Sulit membuahkan hasil jika anggota tim tidak memiliki kemauan belajar.',
      ],
      opportunities: [
        'Program penyiapan suksesi dan pengembangan karyawan berpotensi tinggi di perusahaan.',
        'Kondisi anggota tim yang menunjukkan penurunan motivasi akibat kebosanan atau kurang percaya diri.',
        'Kesempatan memadukan Authoritative (kejelasan tujuan) dengan Coaching (pengembangan cara mencapainya).',
      ],
      strengthsVsOpportunitiesNote:
        'Strengths adalah kemampuan gaya Coaching membangun kompetensi dan refleksi individu, sedangkan Opportunities adalah situasi bisnis—seperti pengembangan kader manager atau pemulihan motivasi—yang membuka ruang penerapan paling bernilai.',
    },
    comparisonSummary: {
      mainFocus: 'Pengembangan kompetensi jangka panjang dan potensi individu',
      communicationApproach: 'Reflektif, penuh pertanyaan pengembang, umpan balik konstruktif',
      decisionMakingApproach: 'Mendorong tim belajar menganalisis dan mengambil keputusan bertahap',
      teamMotivation: 'Pertumbuhan karier, penguasaan keterampilan baru, dan perhatian personal',
      idealSituation: 'Mengembangkan talenta potensial, membangun kemandirian, peningkatan kapabilitas',
      potentialRisk: 'Terlalu lambat untuk krisis mendesak dan terabaikan saat jadwal pemimpin padat',
    },
    inlineSources: [
      'Goleman, D. (2000). Leadership That Gets Results. Harvard Business Review.',
      'BINUS University (2017). 6 Leadership Style; & BINUS University (2019). 6 Managerial Leadership Styles.',
    ],
  },
];
