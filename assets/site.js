(() => {
  "use strict";

  const config = window.SADO_CONFIG;
  const language = document.body.dataset.language === "id" ? "id" : "en";
  const copy = {
    en: {
      nav: [["Packages", "#packages"], ["Destinations", "#destinations"], ["Experiences", "#experiences"], ["About", "#about"]],
      navCta: "Plan your trip",
      eyebrow: "DISCOVER THE LAND OF MINANGKABAU",
      title: "West Sumatra, <i>at your own pace.</i>",
      lead: "From the coast to the highlands, find the places, food and stories that make this region its own.",
      heroCta: "Explore the region",
      heroNote: "Local discovery · Thoughtful travel · Your plans, your pace",
      introEyebrow: "ONE REGION, MANY STORIES",
      introTitle: "A starting point for <i>what moves you.</i>",
      introText: "SADO BISA is a discovery platform for West Sumatra. Browse trip ideas and places, then ask us about planning. Services and availability are confirmed individually; nothing here implies an unverified supplier relationship.",
      packageEyebrow: "FIVE WAYS TO BEGIN",
      packageTitle: "Find your <i>kind of journey.</i>",
      packageIntro: "Transparent indicative starting prices to help you start a conversation. Final pricing depends on dates, group size, inclusions and confirmation.",
      duration: "Duration",
      from: "Indicative start",
      person: "per person",
      flexible: "Flexible",
      quote: "Custom quote",
      packageCta: "Ask about this trip",
      priceNote: "Starting prices are indicative, not a confirmed quote. USD equivalents use a configurable display rate of IDR {rate}/USD and may differ from the rate at booking. Ask for inclusions, exclusions, minimum booking conditions, and a quote for groups of {groupSizes} before confirming; date-specific adjustments may apply.",
      specialPrice: "The USD 40 starting price applies only to this one-day Padang City package.",
      destinationEyebrow: "GET TO KNOW THE REGION",
      destinationTitle: "Places worth <i>taking your time.</i>",
      destinationIntro: "An initial directory of cities, highlands, coast and cultural places. Conditions, access and opening information can change; confirm details locally before setting out.",
      location: "Location",
      suggested: "Suggested time",
      bestTime: "When to go",
      photoIdeas: "Photo ideas",
      related: "Related trip ideas",
      tips: "Visitor note",
      destinationCta: "Ask about visiting",
      localCheck: "Check weather, access, local guidance and any current advisories close to your travel date.",
      experiencesEyebrow: "GO BEYOND THE CHECKLIST",
      experiencesTitle: "Make room for <i>the unexpected.</i>",
      experiencesIntro: "Ideas to shape a trip—not a promise that a specific operator, activity or date is available.",
      experienceNames: ["Minangkabau culture", "Local food & everyday life", "Nature & the outdoors", "Community-led discovery"],
      experienceTexts: [
        "Learn about the region's living traditions and distinctive Rumah Gadang architecture with respectful local context.",
        "Explore regional dishes and market life. Dietary needs and specific food stops should be discussed before a visit.",
        "Consider highland, lake, waterfall or coastal routes. Conditions and safe access vary; confirm before travelling.",
        "Ask about locally rooted experiences and the right way to visit. Participation depends on local consent and availability."
      ],
      aboutEyebrow: "THE SADO BISA APPROACH",
      aboutTitle: "Rooted here. <i>Open to discovery.</i>",
      aboutText: "We help travellers explore West Sumatra with clear information and a direct conversation. SADO BISA is a discovery and inquiry platform; each service, itinerary and booking detail must be confirmed before it is treated as available.",
      values: [["Local context", "Place names, cultural context and practical questions matter."], ["Clear expectations", "Indicative prices stay labelled; details are agreed before booking."], ["Flexible planning", "Start with a route idea, then ask about a trip that fits your group."]],
      ecosystemEyebrow: "MORE TO DISCOVER",
      ecosystemTitle: "A region made by <i>its people.</i>",
      directoryItems: [
        ["Local products", "A future directory for regional food, crafts and small businesses. Ask us about an item or producer; listing and availability are not yet guaranteed."],
        ["Local services", "A growing place to discover guides, transport, stays and experiences. Provider credentials and availability must be checked directly before booking."],
        ["Travel guide", "Practical starting points for routes, cultural etiquette, food and trip preparation. Verify current conditions before you travel."]
      ],
      guideTitle: "Before you set out",
      guideText: "Allow time between destinations, check conditions close to departure, and confirm what is included in any quote. Travel times and access can vary with weather and local conditions.",
      faqEyebrow: "GOOD TO KNOW",
      faqTitle: "Questions, <i>answered plainly.</i>",
      faqs: [
        ["What does a starting price include?", "The listed amounts are indicative starting prices, not a guaranteed package or all-inclusive offer. Ask for a written breakdown of transport, accommodation, meals, entrance fees, guide services and anything excluded."],
        ["Can you tailor a trip for my group?", "You can ask for a custom quotation. Share your dates, group size, interests and preferred pace; any service or itinerary is subject to confirmation."],
        ["Do I need to register to enquire?", "No account is needed. WhatsApp opens a message draft addressed to SADO BISA; you choose whether to send it."],
        ["Is USD 40 the price for every tour?", "No. USD 40 is only the indicative starting price for the one-day Padang City Discovery package. Other packages are shown in IDR, and the custom trip requires a quotation."],
        ["Are local products and providers available to book here?", "Not through this site yet. The directory describes future discovery areas; any provider, product or availability must be confirmed before purchase."]
      ],
      contactEyebrow: "START WITH A CONVERSATION",
      contactTitle: "Tell us what <i>you hope to find.</i>",
      contactText: "Share your dates, group size and interests. We can discuss trip ideas and confirm what may be available.",
      whatsappCta: "Plan your trip via WhatsApp",
      emailCta: "Email SADO BISA",
      whatsappGeneral: "Hello SADO BISA! I am interested in exploring West Sumatra. Please share your tour packages, itinerary, pricing, and availability.",
      contactFine: "No registration required. Sending an inquiry does not confirm availability or a booking.",
      footerText: "West Sumatra discovery, with clear information and a local point of contact.",
      footerLegal: "Prices are indicative. Details and availability require confirmation.",
      backTop: "Back to top",
      floating: "Chat with us",
      startPrice: "From",
      destinationNames: [
        "Padang", "Bukittinggi", "Payakumbuh", "Batusangkar", "Pariaman", "Harau Valley",
        "Lake Maninjau", "Lake Singkarak", "Mount Marapi area", "Lembah Anai", "Mandeh Islands",
        "Pariaman beaches", "Mentawai Islands", "Pagaruyung Palace", "Traditional Minangkabau villages",
        "Historical sites", "Local culinary destinations"
      ],
      destinationDescriptions: [
        "West Sumatra's provincial capital and a starting point for coastal, historical and culinary discovery.",
        "A highland city known for its landmark clock tower and nearby Sianok canyon landscapes.",
        "A city in the highlands of Lima Puluh Kota, often used as a base for exploring the Harau area.",
        "A historic highland town near Pagaruyung, with a strong connection to Minangkabau heritage.",
        "A coastal city known for its shoreline and the offshore Angso Duo island area.",
        "A highland valley in Lima Puluh Kota known for steep rock faces and green agricultural landscapes.",
        "A crater lake bordered by hills, with viewpoints and communities around its shore.",
        "A large lake between highland districts; local access points and activities vary.",
        "A volcanic mountain area. Check current official safety guidance and access restrictions before any approach.",
        "A waterfall and river landscape along the route between Padang and the highlands; roadside access conditions can vary.",
        "A coastal archipelago area in the southern part of the province, with island and bay scenery.",
        "Coastal areas around Pariaman; tides, weather and local conditions shape what is accessible.",
        "An island chain off West Sumatra with distinct communities and natural environments; transport planning needs local confirmation.",
        "A cultural landmark associated with Minangkabau royal history and traditional architecture; verify current visitor information.",
        "Cultural places across the region. Visit respectfully and seek local permission where appropriate.",
        "Historical places across West Sumatra; confirm opening information and local access before visiting.",
        "Food stops and markets across the region; opening times and menu availability vary."
      ],
      destinationLocations: [
        "West coast of Sumatra", "Agam highlands", "Lima Puluh Kota", "Tanah Datar", "West coast of Sumatra",
        "Lima Puluh Kota", "Agam", "Tanah Datar and Solok areas", "Central highlands", "Padang–Bukittinggi route",
        "South coast, near Pesisir Selatan", "West coast of Sumatra", "Offshore, west of Sumatra",
        "Pagaruyung, Tanah Datar", "Across West Sumatra", "Across West Sumatra", "Across West Sumatra"
      ],
      destinationPhotoIdeas: [
        "City streets, coastal scenery and food", "Highland streets and canyon scenery", "Town life and surrounding highlands",
        "Traditional architecture and highland scenery", "Coastal life and shoreline", "Valley landscapes and rock formations",
        "Lake and surrounding hills", "Lakeside landscapes", "Mountain scenery from permitted viewpoints",
        "Water and roadside scenery where safely accessible", "Coastal bays and island views", "Shoreline and local life",
        "Island scenery where access is permitted", "Traditional architecture and cultural details",
        "Architecture and everyday details with permission", "Historic architecture and details where photography is permitted",
        "Regional dishes and market details"
      ],
      destinationDurations: [
        "Half to 1 day", "1 day", "Half to 1 day", "Half to 1 day", "Half to 1 day", "Half to 1 day",
        "1 day or more", "Half to 1 day", "Plan with current safety advice", "A short stop or longer visit",
        "1 day or more", "Half to 1 day", "Several days; plan transport first", "Half to 1 day",
        "Allow time with a local host", "Varies by site", "Allow time to explore"
      ],
      genericBestTime: "Confirm the seasonal weather and local conditions for your dates.",
      genericTip: "Local access and visitor arrangements may change. Confirm before travelling.",
      packageNames: [
        "Padang City Discovery", "West Sumatra Highlights", "Minangkabau Heritage Journey",
        "West Sumatra Complete Experience", "Private Custom Adventure"
      ],
      routeIdea: "Route idea",
      packageRoutes: [
        "Padang City only · city and heritage discovery · local food · coastal stops",
        "Padang · Bukittinggi · Minangkabau culture · highland scenery",
        "Bukittinggi · Pagaruyung Palace · traditional architecture · local cuisine",
        "Padang · Bukittinggi · Pagaruyung · highland and nature stops",
        "Route, pace and activities discussed to suit your group and confirmed locally"
      ],
      packageDescriptions: [
        "A one-day introduction to Padang's city life, historical places, local culture, food and coast. Coverage is Padang City only; exact stops are agreed during planning.",
        "A two-day, one-night route idea connecting Padang and Bukittinggi, with Minangkabau culture, scenery and regional food.",
        "A three-day, two-night heritage-focused route idea around Bukittinggi, Pagaruyung and traditional Minangkabau architecture and culture.",
        "A four-day, three-night route idea spanning Padang, Bukittinggi, Pagaruyung and selected highland and nature stops.",
        "A custom-quoted trip concept for private groups interested in a flexible route, nature, trekking or local village experiences. Activities depend on safety, local permissions and availability."
      ],
      packageDurations: ["1 day", "2 days · 1 night", "3 days · 2 nights", "4 days · 3 nights", "Flexible"],
      packageRegions: ["Padang City only", "Padang · Bukittinggi", "Bukittinggi · Pagaruyung", "Padang · highlands", "By consultation"],
    },
    id: {
      nav: [["Paket Wisata", "#packages"], ["Destinasi", "#destinations"], ["Pengalaman", "#experiences"], ["Tentang", "#about"]],
      navCta: "Rencanakan perjalanan",
      eyebrow: "JELAJAHI TANAH MINANGKABAU",
      title: "Sumatera Barat, <i>sesuai langkahmu.</i>",
      lead: "Dari pesisir hingga dataran tinggi, temukan tempat, kuliner, dan cerita yang menjadikan daerah ini begitu khas.",
      heroCta: "Jelajahi Sumatera Barat",
      heroNote: "Temukan sisi lokal · Perjalanan penuh makna · Sesuai rencanamu",
      introEyebrow: "SATU DAERAH, BANYAK CERITA",
      introTitle: "Awal perjalanan untuk <i>hal yang kamu cari.</i>",
      introText: "SADO BISA adalah platform penemuan Sumatera Barat. Jelajahi ide perjalanan dan tempat, lalu tanyakan rencana perjalanan kepada kami. Layanan dan ketersediaan dikonfirmasi satu per satu; informasi di sini bukan klaim kemitraan yang belum terverifikasi.",
      packageEyebrow: "LIMA PILIHAN UNTUK MEMULAI",
      packageTitle: "Temukan <i>perjalananmu.</i>",
      packageIntro: "Harga awal indikatif yang transparan untuk memulai percakapan. Harga akhir bergantung pada tanggal, jumlah peserta, rincian layanan, dan konfirmasi.",
      duration: "Durasi",
      from: "Harga awal indikatif",
      person: "per orang",
      flexible: "Fleksibel",
      quote: "Minta penawaran",
      packageCta: "Tanyakan paket ini",
      priceNote: "Harga awal hanya indikatif, bukan penawaran yang dikonfirmasi. Perkiraan USD menggunakan kurs tampilan yang dapat diubah, Rp{rate}/USD, dan dapat berbeda dari kurs saat pemesanan. Tanyakan rincian layanan, hal yang tidak termasuk, syarat minimum pemesanan, dan penawaran untuk rombongan {groupSizes}; penyesuaian sesuai tanggal dapat berlaku.",
      specialPrice: "Harga awal USD 40 hanya berlaku untuk paket Padang City Discovery satu hari ini.",
      destinationEyebrow: "KENALI SUMATERA BARAT",
      destinationTitle: "Tempat yang layak <i>dinikmati perlahan.</i>",
      destinationIntro: "Direktori awal kota, dataran tinggi, pesisir, dan tempat budaya. Kondisi, akses, dan informasi kunjungan dapat berubah; konfirmasikan sebelum berangkat.",
      location: "Lokasi",
      suggested: "Durasi saran",
      bestTime: "Waktu berkunjung",
      photoIdeas: "Ide foto",
      related: "Ide perjalanan terkait",
      tips: "Catatan pengunjung",
      destinationCta: "Tanyakan kunjungan",
      localCheck: "Periksa cuaca, akses, panduan lokal, dan imbauan terkini mendekati tanggal perjalanan.",
      experiencesEyebrow: "JELAJAHI LEBIH DARI DAFTAR TEMPAT",
      experiencesTitle: "Sisakan ruang untuk <i>kejutan.</i>",
      experiencesIntro: "Ide untuk menyusun perjalanan—bukan janji bahwa operator, aktivitas, atau tanggal tertentu tersedia.",
      experienceNames: ["Budaya Minangkabau", "Kuliner & keseharian lokal", "Alam & aktivitas luar ruang", "Jelajah bersama komunitas"],
      experienceTexts: [
        "Kenali tradisi yang terus hidup dan arsitektur Rumah Gadang dengan konteks lokal yang penuh hormat.",
        "Jelajahi masakan daerah dan suasana pasar. Kebutuhan makanan dan tempat makan tertentu sebaiknya dibicarakan terlebih dahulu.",
        "Pertimbangkan rute dataran tinggi, danau, air terjun, atau pesisir. Kondisi dan akses aman beragam; konfirmasikan sebelum bepergian.",
        "Tanyakan pengalaman yang berakar pada kehidupan lokal dan cara berkunjung yang tepat. Partisipasi bergantung pada persetujuan warga dan ketersediaan."
      ],
      aboutEyebrow: "CARA SADO BISA",
      aboutTitle: "Berakar di sini. <i>Terbuka untuk dijelajahi.</i>",
      aboutText: "Kami membantu wisatawan menjelajahi Sumatera Barat dengan informasi jelas dan percakapan langsung. SADO BISA adalah platform penemuan dan pertanyaan; setiap layanan, rencana perjalanan, dan detail pemesanan harus dikonfirmasi sebelum dianggap tersedia.",
      values: [["Konteks lokal", "Nama tempat, konteks budaya, dan pertanyaan praktis itu penting."], ["Ekspektasi yang jelas", "Harga indikatif tetap diberi keterangan; detail disepakati sebelum pemesanan."], ["Rencana fleksibel", "Mulai dari ide rute, lalu tanyakan perjalanan yang sesuai untuk rombonganmu."]],
      ecosystemEyebrow: "MASIH BANYAK YANG BISA DITEMUKAN",
      ecosystemTitle: "Daerah yang hidup bersama <i>warganya.</i>",
      directoryItems: [
        ["Produk lokal", "Direktori mendatang untuk pangan daerah, kerajinan, dan usaha kecil. Tanyakan produk atau produsen; daftar dan ketersediaan belum dijamin."],
        ["Layanan lokal", "Tempat untuk mengenal pemandu, transportasi, penginapan, dan pengalaman. Periksa langsung kredensial penyedia dan ketersediaan sebelum memesan."],
        ["Panduan perjalanan", "Informasi awal tentang rute, etika budaya, kuliner, dan persiapan perjalanan. Periksa kondisi terbaru sebelum berangkat."]
      ],
      guideTitle: "Sebelum berangkat",
      guideText: "Sisakan waktu antar destinasi, periksa kondisi menjelang keberangkatan, dan pastikan isi setiap penawaran. Waktu tempuh dan akses dapat berubah mengikuti cuaca dan kondisi setempat.",
      faqEyebrow: "INFORMASI PENTING",
      faqTitle: "Pertanyaan, <i>dijawab dengan jelas.</i>",
      faqs: [
        ["Apa saja yang termasuk dalam harga awal?", "Harga yang tertera adalah harga awal indikatif, bukan paket terjamin atau penawaran lengkap. Tanyakan rincian tertulis untuk transportasi, penginapan, makanan, tiket masuk, layanan pemandu, dan hal yang tidak termasuk."],
        ["Bisakah perjalanan disesuaikan untuk rombongan saya?", "Kamu dapat meminta penawaran khusus. Sampaikan tanggal, jumlah peserta, minat, dan tempo perjalanan; semua layanan dan rencana perjalanan menunggu konfirmasi."],
        ["Apakah saya perlu mendaftar untuk bertanya?", "Tidak perlu membuat akun. WhatsApp akan membuka draf pesan untuk SADO BISA; kamu yang memutuskan untuk mengirimnya."],
        ["Apakah USD 40 berlaku untuk semua tur?", "Tidak. USD 40 hanya harga awal indikatif untuk paket Padang City Discovery satu hari. Paket lain ditampilkan dalam rupiah dan perjalanan khusus memerlukan penawaran."],
        ["Apakah produk dan penyedia lokal bisa dipesan di sini?", "Belum melalui situs ini. Direktori menjelaskan kategori penemuan mendatang; penyedia, produk, atau ketersediaannya harus dikonfirmasi sebelum pembelian."]
      ],
      contactEyebrow: "MULAI DENGAN PERCAKAPAN",
      contactTitle: "Ceritakan hal yang <i>ingin kamu temukan.</i>",
      contactText: "Bagikan tanggal, jumlah peserta, dan minatmu. Kita bisa membahas ide perjalanan dan mengonfirmasi kemungkinan ketersediaannya.",
      whatsappCta: "Rencanakan perjalanan via WhatsApp",
      emailCta: "Email SADO BISA",
      whatsappGeneral: "Halo SADO BISA! Saya tertarik menjelajahi Sumatera Barat. Mohon informasi paket wisata, itinerary, harga, dan ketersediaannya.",
      contactFine: "Tidak perlu mendaftar. Pertanyaan tidak mengonfirmasi ketersediaan atau pemesanan.",
      footerText: "Jelajahi Sumatera Barat dengan informasi yang jelas dan kontak lokal.",
      footerLegal: "Harga bersifat indikatif. Detail dan ketersediaan perlu dikonfirmasi.",
      backTop: "Kembali ke atas",
      floating: "Hubungi kami",
      startPrice: "Mulai",
      destinationNames: [
        "Padang", "Bukittinggi", "Payakumbuh", "Batusangkar", "Pariaman", "Lembah Harau",
        "Danau Maninjau", "Danau Singkarak", "Kawasan Gunung Marapi", "Lembah Anai", "Kepulauan Mandeh",
        "Pantai Pariaman", "Kepulauan Mentawai", "Istana Pagaruyung", "Nagari tradisional Minangkabau",
        "Situs bersejarah", "Destinasi kuliner lokal"
      ],
      destinationDescriptions: [
        "Ibu kota provinsi Sumatera Barat dan titik awal untuk menjelajahi pesisir, sejarah, dan kuliner.",
        "Kota dataran tinggi dengan landmark Jam Gadang dan lanskap Ngarai Sianok di sekitarnya.",
        "Kota di dataran tinggi Kabupaten Lima Puluh Kota, sering menjadi titik singgah untuk menjelajahi kawasan Harau.",
        "Kota bersejarah di dataran tinggi dekat Pagaruyung dengan kaitan kuat pada warisan Minangkabau.",
        "Kota pesisir yang dikenal dengan garis pantainya dan kawasan Pulau Angso Duo.",
        "Lembah dataran tinggi di Lima Puluh Kota dengan tebing terjal dan lanskap pertanian hijau.",
        "Danau kawah yang dikelilingi perbukitan dan permukiman di tepian.",
        "Danau luas di antara beberapa kabupaten dataran tinggi; akses dan aktivitas setempat beragam.",
        "Kawasan gunung berapi. Periksa panduan keselamatan resmi dan pembatasan akses terbaru sebelum mendekat.",
        "Lanskap air terjun dan sungai di jalur Padang–dataran tinggi; kondisi akses dari jalan dapat berubah.",
        "Kawasan kepulauan pesisir di selatan provinsi dengan pemandangan pulau dan teluk.",
        "Kawasan pesisir sekitar Pariaman; pasang surut, cuaca, dan kondisi lokal memengaruhi akses.",
        "Gugusan pulau di lepas pantai Sumatera Barat dengan komunitas dan alam yang khas; rencana transportasi perlu dikonfirmasi.",
        "Landmark budaya yang berkaitan dengan sejarah kerajaan Minangkabau dan arsitektur tradisional; periksa informasi kunjungan terbaru.",
        "Tempat budaya di berbagai daerah. Berkunjunglah dengan hormat dan minta izin setempat bila diperlukan.",
        "Tempat bersejarah di Sumatera Barat; periksa informasi buka dan akses lokal sebelum berkunjung.",
        "Tempat kuliner dan pasar di berbagai daerah; jam buka dan ketersediaan menu beragam."
      ],
      destinationLocations: [
        "Pesisir barat Sumatera", "Dataran tinggi Agam", "Lima Puluh Kota", "Tanah Datar", "Pesisir barat Sumatera",
        "Lima Puluh Kota", "Agam", "Kawasan Tanah Datar dan Solok", "Dataran tinggi bagian tengah", "Jalur Padang–Bukittinggi",
        "Pesisir selatan, dekat Pesisir Selatan", "Pesisir barat Sumatera", "Lepas pantai, di barat Sumatera",
        "Pagaruyung, Tanah Datar", "Di berbagai daerah Sumatera Barat", "Di berbagai daerah Sumatera Barat", "Di berbagai daerah Sumatera Barat"
      ],
      destinationPhotoIdeas: [
        "Suasana kota, pesisir, dan kuliner", "Suasana dataran tinggi dan lanskap ngarai", "Kehidupan kota dan dataran tinggi sekitarnya",
        "Arsitektur tradisional dan lanskap dataran tinggi", "Kehidupan pesisir dan garis pantai", "Lanskap lembah dan formasi batu",
        "Danau dan perbukitan sekitarnya", "Lanskap tepian danau", "Pemandangan gunung dari titik yang diizinkan",
        "Air dan pemandangan jalan jika dapat diakses dengan aman", "Teluk pesisir dan pemandangan pulau", "Garis pantai dan kehidupan lokal",
        "Pemandangan pulau jika akses diizinkan", "Arsitektur tradisional dan detail budaya",
        "Arsitektur dan keseharian dengan izin", "Arsitektur dan detail bersejarah jika fotografi diizinkan",
        "Hidangan daerah dan suasana pasar"
      ],
      destinationDurations: [
        "Setengah hingga 1 hari", "1 hari", "Setengah hingga 1 hari", "Setengah hingga 1 hari", "Setengah hingga 1 hari", "Setengah hingga 1 hari",
        "1 hari atau lebih", "Setengah hingga 1 hari", "Rencanakan dengan panduan keselamatan terbaru", "Singgah sebentar atau kunjungan lebih lama",
        "1 hari atau lebih", "Setengah hingga 1 hari", "Beberapa hari; rencanakan transportasi lebih dulu", "Setengah hingga 1 hari",
        "Luangkan waktu bersama tuan rumah lokal", "Beragam menurut situs", "Luangkan waktu untuk menjelajah"
      ],
      genericBestTime: "Konfirmasikan cuaca musiman dan kondisi lokal untuk tanggal kunjungan.",
      genericTip: "Akses dan pengaturan kunjungan lokal dapat berubah. Konfirmasikan sebelum berangkat.",
      packageNames: [
        "Padang City Discovery", "West Sumatra Highlights", "Minangkabau Heritage Journey",
        "West Sumatra Complete Experience", "Private Custom Adventure"
      ],
      routeIdea: "Ide rute",
      packageRoutes: [
        "Hanya Kota Padang · jelajah kota dan sejarah · kuliner lokal · pesisir",
        "Padang · Bukittinggi · budaya Minangkabau · lanskap dataran tinggi",
        "Bukittinggi · Istana Pagaruyung · arsitektur tradisional · kuliner lokal",
        "Padang · Bukittinggi · Pagaruyung · destinasi alam dan dataran tinggi",
        "Rute, tempo, dan aktivitas dibicarakan sesuai rombongan serta dikonfirmasi secara lokal"
      ],
      packageDescriptions: [
        "Pengenalan satu hari ke kehidupan kota Padang, tempat bersejarah, budaya lokal, kuliner, dan pesisir. Cakupan hanya Kota Padang; tempat yang dikunjungi dibicarakan saat perencanaan.",
        "Ide rute dua hari satu malam yang menghubungkan Padang dan Bukittinggi, dengan budaya Minangkabau, pemandangan, dan kuliner daerah.",
        "Ide rute tiga hari dua malam yang berfokus pada warisan di sekitar Bukittinggi, Pagaruyung, arsitektur tradisional dan budaya Minangkabau.",
        "Ide rute empat hari tiga malam melintasi Padang, Bukittinggi, Pagaruyung, dan pilihan destinasi alam serta dataran tinggi.",
        "Konsep perjalanan dengan penawaran khusus untuk rombongan yang menginginkan rute fleksibel, alam, trekking, atau pengalaman nagari. Aktivitas bergantung pada keselamatan, izin lokal, dan ketersediaan."
      ],
      packageDurations: ["1 hari", "2 hari · 1 malam", "3 hari · 2 malam", "4 hari · 3 malam", "Fleksibel"],
      packageRegions: ["Kota Padang saja", "Padang · Bukittinggi", "Bukittinggi · Pagaruyung", "Padang · dataran tinggi", "Sesuai konsultasi"],
    }
  }[language];

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const formatIdr = (amount) => new Intl.NumberFormat(language === "id" ? "id-ID" : "en-US", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(amount);
  const usdToIdr = (amount) => Math.round(amount * config.idrPerUsd / 10000) * 10000;
  const waLink = (message) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  const tripMessage = (packageName) => language === "id"
    ? `Halo SADO BISA! Saya tertarik dengan paket ${packageName}. Mohon informasi itinerary, harga, inklusi, dan ketersediaannya.`
    : `Hello SADO BISA! I am interested in the ${packageName} package. Please share the itinerary, pricing, inclusions, and availability.`;
  const ids = [
    "padang", "bukittinggi", "payakumbuh", "batusangkar", "pariaman", "harau-valley",
    "lake-maninjau", "lake-singkarak", "mount-marapi", "lembah-anai", "mandeh-islands",
    "pariaman-beaches", "mentawai-islands", "pagaruyung-palace", "minangkabau-villages",
    "historical-sites", "local-food"
  ];

  const packageCards = copy.packageNames.map((name, index) => {
    const pricing = config.pricing[index];
    const amount = pricing.startingIdr;
    const usd = pricing.startingUsd;
    const price = pricing.unit === "quotation"
      ? `<span class="price-amount">${esc(copy.quote)}</span>`
      : usd
        ? `<span class="price-amount">USD ${usd} <small>${esc(copy.person)}</small></span><span class="price-equivalent">${esc(formatIdr(usdToIdr(usd)))} approx.</span>`
        : `<span class="price-amount">${esc(formatIdr(amount))} <small>${esc(copy.person)}</small></span><span class="price-equivalent">≈ USD ${(amount / config.idrPerUsd).toFixed(0)}</span>`;
    const badge = index === 0 ? `<span class="package-badge">${esc(copy.specialPrice)}</span>` : "";
    return `<article class="package-card${index === 0 ? " featured" : ""}" id="package-${index + 1}">
      <div class="package-index">0${index + 1} <span>${esc(copy.packageRegions[index])}</span></div>
      <h3>${esc(name)}</h3>
      <p>${esc(copy.packageDescriptions[index])}</p>
      <div class="package-route"><span>${esc(copy.routeIdea)}</span><p>${esc(copy.packageRoutes[index])}</p></div>
      <div class="package-meta"><span>${esc(copy.duration)}</span><strong>${esc(copy.packageDurations[index])}</strong></div>
      <div class="package-price"><span class="price-label">${esc(copy.from)}</span>${price}</div>
      ${badge}
      <a class="text-link" href="${waLink(tripMessage(name))}" target="_blank" rel="noopener noreferrer" data-track="package-inquiry" data-package="${esc(name)}">${esc(copy.packageCta)} <span aria-hidden="true">↗</span></a>
    </article>`;
  }).join("");

  const destinationCards = copy.destinationNames.map((name, index) => {
    const related = [
      [1, 2, 4, 5], [2, 3, 4, 5], [4, 5], [3, 4, 5], [2, 4, 5], [4, 5],
      [2, 4, 5], [4, 5], [4, 5], [2, 4, 5], [4, 5], [2, 4, 5], [5],
      [3, 4, 5], [3, 4, 5], [2, 3, 4, 5], [1, 2, 3, 4, 5]
    ][index].map((packageNumber) =>
      `<a href="#package-${packageNumber}">${esc(copy.packageNames[packageNumber - 1])}</a>`
    ).join("");
    const message = language === "id"
      ? `Halo SADO BISA! Saya ingin bertanya tentang kunjungan ke ${name}. Mohon informasi perjalanan dan kondisi terkini.`
      : `Hello SADO BISA! I would like to ask about visiting ${name}. Please share travel information and current conditions.`;
    return `<article class="destination-card" id="destination-${ids[index]}">
      <div class="destination-count">${String(index + 1).padStart(2, "0")}</div>
      <h3>${esc(name)}</h3>
      <p>${esc(copy.destinationDescriptions[index])}</p>
      <dl class="destination-facts">
        <div><dt>${esc(copy.location)}</dt><dd>${esc(copy.destinationLocations[index])}</dd></div>
        <div><dt>${esc(copy.suggested)}</dt><dd>${esc(copy.destinationDurations[index])}</dd></div>
        <div><dt>${esc(copy.bestTime)}</dt><dd>${esc(copy.genericBestTime)}</dd></div>
        <div><dt>${esc(copy.photoIdeas)}</dt><dd>${esc(copy.destinationPhotoIdeas[index])}</dd></div>
      </dl>
      <p class="destination-tip">${esc(copy.genericTip)}</p>
      <div class="related-packages"><span>${esc(copy.related)}</span>${related}</div>
      <a class="text-link" href="${waLink(message)}" target="_blank" rel="noopener noreferrer" data-track="destination-inquiry" data-destination="${esc(name)}">${esc(copy.destinationCta)} <span aria-hidden="true">↗</span></a>
    </article>`;
  }).join("");

  const nav = copy.nav.map(([label, target]) => `<a href="${target}">${esc(label)}</a>`).join("");
  const experiences = copy.experienceNames.map((name, index) => `<article class="experience-item">
    <span class="experience-number">0${index + 1}</span><h3>${esc(name)}</h3><p>${esc(copy.experienceTexts[index])}</p>
  </article>`).join("");
  const values = copy.values.map(([title, description]) => `<article class="value-item"><span class="value-mark">✳</span><h3>${esc(title)}</h3><p>${esc(description)}</p></article>`).join("");
  const directory = copy.directoryItems.map(([title, description], index) => `<article class="directory-card">
    <span class="directory-index">0${index + 1}</span><h3>${esc(title)}</h3><p>${esc(description)}</p>
  </article>`).join("");
  const faqs = copy.faqs.map(([question, answer]) => `<details class="faq-item"><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("");
  const structuredFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map(([question, answer]) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer }
    }))
  };
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.brand,
    description: copy.introText,
    email: config.email,
    telephone: `+${config.whatsapp}`,
    url: `${window.location.origin}${config.routes[language]}`,
    areaServed: { "@type": "AdministrativeArea", name: "West Sumatra, Indonesia" }
  };
  const safeJson = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

  document.title = language === "id"
    ? "Wisata Sumatera Barat & Ide Perjalanan | SADO BISA"
    : "West Sumatra Tours & Travel Ideas | SADO BISA";
  document.querySelector('link[rel="canonical"]')?.remove();
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = `${window.location.origin}${config.routes[language]}`;
  document.head.append(canonical);
  for (const [locale, hrefLang] of [["en", "en"], ["id", "id-ID"]]) {
    const alternate = document.createElement("link");
    alternate.rel = "alternate";
    alternate.hreflang = hrefLang;
    alternate.href = `${window.location.origin}${config.routes[locale]}`;
    document.head.append(alternate);
  }
  const xDefault = document.createElement("link");
  xDefault.rel = "alternate";
  xDefault.hreflang = "x-default";
  xDefault.href = `${window.location.origin}${config.routes.en}`;
  document.head.append(xDefault);
  for (const [property, content] of [
    ["og:url", canonical.href],
    ["og:locale", language === "id" ? "id_ID" : "en_US"],
    ["og:locale:alternate", language === "id" ? "en_US" : "id_ID"]
  ]) {
    let meta = document.querySelector(`meta[property="${property}"]`);
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("property", property);
      document.head.append(meta);
    }
    meta.content = content;
  }

  document.querySelector("#site").innerHTML = `
    <header class="site-header">
      <a class="wordmark" href="${config.routes[language]}" aria-label="${config.brand}, ${config.tagline}">
        <span>${config.brand}</span><small>${config.tagline}</small>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span class="sr-only">${language === "id" ? "Buka navigasi" : "Open navigation"}</span><i></i><i></i></button>
      <nav class="primary-nav" id="primary-nav" aria-label="${language === "id" ? "Navigasi utama" : "Main navigation"}">${nav}
        <a class="nav-cta" href="#contact">${esc(copy.navCta)} <span aria-hidden="true">↗</span></a>
        <div class="language-switch" aria-label="${language === "id" ? "Pilih bahasa" : "Choose language"}">
          <a href="${config.routes.en}" lang="en" hreflang="en" ${language === "en" ? 'aria-current="page"' : ""} data-language-choice="en">EN</a>
          <span aria-hidden="true">/</span>
          <a href="${config.routes.id}" lang="id" hreflang="id-ID" ${language === "id" ? 'aria-current="page"' : ""} data-language-choice="id">ID</a>
        </div>
      </nav>
    </header>
    <main id="main">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-image" role="img" aria-label="${language === "id" ? "Lanskap pegunungan dan danau, ilustrasi perjalanan" : "Mountain and lake landscape, illustrative travel image"}"></div>
        <div class="hero-shade"></div>
        <div class="hero-content">
          <p class="eyebrow">${esc(copy.eyebrow)}</p>
          <h1 id="hero-title">${copy.title}</h1>
          <p class="hero-lead">${esc(copy.lead)}</p>
          <a class="button button-gold" href="#destinations">${esc(copy.heroCta)} <span aria-hidden="true">↗</span></a>
          <p class="hero-note">${esc(copy.heroNote)}</p>
        </div>
        <div class="hero-caption">${language === "id" ? "SUMATERA BARAT · INDONESIA" : "WEST SUMATRA · INDONESIA"}</div>
      </section>
      <section class="intro-section section-wrap">
        <div class="section-kicker">${esc(copy.introEyebrow)}</div>
        <div class="intro-grid"><h2>${copy.introTitle}</h2><p>${esc(copy.introText)}</p></div>
      </section>
      <section class="packages-section section-wrap" id="packages">
        <div class="section-heading">
          <div><p class="section-kicker">${esc(copy.packageEyebrow)}</p><h2>${copy.packageTitle}</h2></div>
          <p>${esc(copy.packageIntro)}</p>
        </div>
        <div class="package-grid">${packageCards}</div>
        <p class="price-disclaimer">${esc(copy.priceNote
          .replace("{rate}", new Intl.NumberFormat(language === "id" ? "id-ID" : "en-US").format(config.idrPerUsd))
          .replace("{groupSizes}", language === "id"
            ? `${config.groupSizeOptions.slice(0, -1).join(", ")} atau ${config.groupSizeOptions.at(-1)} orang`
            : `${config.groupSizeOptions.slice(0, -1).join(", ")}, or ${config.groupSizeOptions.at(-1)} people`))}</p>
      </section>
      <section class="destinations-section section-wrap" id="destinations">
        <div class="section-heading">
          <div><p class="section-kicker">${esc(copy.destinationEyebrow)}</p><h2>${copy.destinationTitle}</h2></div>
          <p>${esc(copy.destinationIntro)}</p>
        </div>
        <div class="destination-grid">${destinationCards}</div>
        <p class="travel-check"><span aria-hidden="true">✳</span> ${esc(copy.localCheck)}</p>
      </section>
      <section class="experiences-section section-wrap" id="experiences">
        <div class="section-heading">
          <div><p class="section-kicker">${esc(copy.experiencesEyebrow)}</p><h2>${copy.experiencesTitle}</h2></div>
          <p>${esc(copy.experiencesIntro)}</p>
        </div>
        <div class="experience-grid">${experiences}</div>
      </section>
      <section class="about-section" id="about">
        <div class="about-inner section-wrap">
          <div class="about-copy"><p class="section-kicker">${esc(copy.aboutEyebrow)}</p><h2>${copy.aboutTitle}</h2><p>${esc(copy.aboutText)}</p></div>
          <div class="values-grid">${values}</div>
        </div>
      </section>
      <section class="ecosystem-section section-wrap" id="discover">
        <div class="section-heading">
          <div><p class="section-kicker">${esc(copy.ecosystemEyebrow)}</p><h2>${copy.ecosystemTitle}</h2></div>
          <p>${esc(copy.guideText)}</p>
        </div>
        <div class="directory-grid">${directory}</div>
        <aside class="guide-note"><span class="guide-icon" aria-hidden="true">↗</span><div><h3>${esc(copy.guideTitle)}</h3><p>${esc(copy.guideText)}</p></div><a class="text-link" href="#faq">${language === "id" ? "Baca tanya jawab" : "Read the FAQs"} <span aria-hidden="true">↓</span></a></aside>
      </section>
      <section class="faq-section section-wrap" id="faq">
        <div class="faq-intro"><p class="section-kicker">${esc(copy.faqEyebrow)}</p><h2>${copy.faqTitle}</h2></div>
        <div class="faq-list">${faqs}</div>
      </section>
      <section class="contact-section" id="contact">
        <div class="contact-inner"><p class="section-kicker">${esc(copy.contactEyebrow)}</p><h2>${copy.contactTitle}</h2><p>${esc(copy.contactText)}</p>
          <div class="contact-actions">
            <a class="button button-gold" href="${waLink(copy.whatsappGeneral)}" target="_blank" rel="noopener noreferrer" data-track="whatsapp-general">${esc(copy.whatsappCta)} <span aria-hidden="true">↗</span></a>
            <a class="button button-outline" href="mailto:${config.email}">${esc(copy.emailCta)} <span aria-hidden="true">↗</span></a>
          </div><p class="contact-fine">${esc(copy.contactFine)}</p>
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <a class="wordmark footer-wordmark" href="${config.routes[language]}"><span>${config.brand}</span><small>${config.tagline}</small></a>
      <p>${esc(copy.footerText)}<br><span>${esc(copy.footerLegal)}</span></p>
      <a class="footer-top" href="#main">${esc(copy.backTop)} ↑</a>
      <small class="copyright">© ${new Date().getFullYear()} ${config.brand}</small>
    </footer>
    <a class="floating-whatsapp" href="${waLink(copy.whatsappGeneral)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(copy.floating)}" data-track="whatsapp-floating">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .1 5.4.1 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6a12 12 0 0 0 5.8 1.5h.1c6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.7-8.4ZM12.1 21.8h-.1a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.5 4.4-10 9.9-10a9.8 9.8 0 0 1 7.1 3 9.9 9.9 0 0 1 2.9 7.1c0 5.4-4.5 9.8-10 9.8Zm5.5-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.3Z"/></svg>
    </a>
  `;
  for (const data of [organization, structuredFaq]) {
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = safeJson(data);
    document.head.append(schema);
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
  });
  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });

  const emitAnalytics = (detail) => {
    window.dispatchEvent(new CustomEvent("sado:analytics", { detail }));
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ ...detail, event: detail.event });
  };
  emitAnalytics({
    event: "page_view",
    page: window.location.pathname,
    language,
    source: document.referrer ? new URL(document.referrer).origin : "direct"
  });
  if ("IntersectionObserver" in window) {
    const viewed = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target;
        emitAnalytics({
          event: card.classList.contains("package-card") ? "package_view" : "destination_view",
          package: card.querySelector("h3")?.textContent,
          destination: card.classList.contains("destination-card") ? card.querySelector("h3")?.textContent : undefined,
          language
        });
        observer.unobserve(card);
      }
    }, { threshold: 0.35 });
    document.querySelectorAll(".package-card, .destination-card").forEach((card) => viewed.observe(card));
  }
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-track], [data-language-choice]");
    if (!link) return;
    const detail = {
      event: link.dataset.track || "language-selection",
      package: link.dataset.package,
      destination: link.dataset.destination,
      language: link.dataset.languageChoice || language
    };
    emitAnalytics(detail);
  });
})();
