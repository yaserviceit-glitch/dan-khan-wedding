(() => {
  const WEDDING_DATE = new Date("2027-02-01T10:00:00+07:00");
  const STORAGE_KEY = "dankhan_wedding_wishes_v2";

  const hostsData = {
    lo: {
      groom: [
        "ທ່ານ ສຸດຖະໜອມ + ນາງ ພຸດມະນີ ສິງດາລາ",
        "ທ່ານ ອຸດອນ + ນາງ ຫຼ້າຊາຕີ ສິງດາລາ",
        "ທ່ານ ຄຳສະຫ່ວາງ + ນາງ ເສີມໄພວັນ ຈັນທະຣາສີ",
        "ທ່ານ ສຸດແສນແພງ + ນາງ ໄຜ່ຄຳ ສິງດາລາ",
        "ທ່ານ ໝອນ ນວນສີວົງ + ນາງ ອັກສອນໄຊ ລັດຕະນະວົງ",
        "ທ່ານ ສອນທະນູ + ນາງ ນາວິລັດ ສິງດາລາ"
      ],
      bride: [
        "ທ່ານ ວັນເຮືອງ ຄຳພັນທອງ",
        "ທ່ານ ດາວວີ + ນາງ ທອງວັນ ຄຳພັນທອງ",
        "ທ່ານ ສຸຕ່ຳ + ນາງ ວຽງແກ້ວ ຄຳພັນທອງ",
        "ທ່ານ ພ/ທ ສິງວົງໄຊ + ນາງ ຄຳສີ ເພັດທະວີຄຳ",
        "ທ່ານ ຄອນ + ນາງ ຄຳມົນ ນັນທະວົງວິໄລ",
        "ທ່ານ ສີວອງ + ນາງ ຄຳຫຼ້າ ຄຳພັນທອງ"
      ]
    },
    en: {
      groom: [
        "Mr. Soutthanom & Mrs. Phoudmany Singdala",
        "Mr. Oudone & Mrs. Laxaty Singdala",
        "Mr. Khamsavang & Mrs. Sermphaivanh Chanthalasy",
        "Mr. Soutsaenphaeng & Mrs. Phaikham Singdala",
        "Mr. Mone Nouansyvong & Mrs. Aksornxay Lattanavong",
        "Mr. Sornthanou & Mrs. Navilat Singdala"
      ],
      bride: [
        "Mr. Vanheueng Khamphanthong",
        "Mr. Daovy & Mrs. Thongvan Khamphanthong",
        "Mr. Soutam & Mrs. Viengkeo Khamphanthong",
        "Lt. Col. Singvongxay & Mrs. Khamsy Phetthavykham",
        "Mr. Khone & Mrs. Khammone Nanthavongvilay",
        "Mr. Syvong & Mrs. Khamla Khamphanthong"
      ]
    }
  };

  const i18n = {
    lo: {
      cover_kicker: "WEDDING INVITATION OF",
      cover_invite_label: "INVITATION",
      cover_lao_couple: "ທ້າວ ແດນພູເຂົາ ສິງດາລາ & ນາງ ຂັນເງິນ ຄຳພັນທອງ",
      cover_venue_inline: "ພັດຕະຄານ ຊຽງຂວາງໃໝ່",
      apology_note: "( ຂໍອະໄພທີ່ບໍ່ໄດ້ມາຮຽນເຊີນທ່ານ ດ້ວຍຕົນເອງ )",
      open_btn: "ເປີດບັດເຊີນ",
      nav_invite: "ບັດເຊີນ",
      nav_couple: "ຄູ່ບ່າວສາວ",
      nav_schedule: "ກຳນົດການ",
      nav_gallery: "ຮູບພາບ",
      nav_venue: "ສະຖານທີ່",
      nav_gift: "ຂອງຂວັນ",
      nav_rsvp: "ຕອບຮັບ",
      hero_save_date: "SAVE THE DATE • 01.02.2027",
      scroll_down: "ເລື່ອນລົງ",
      card_heading_lao: "ບັດເຊີນ",
      cordially_inviting: "ຂໍຮຽນເຊີນ",
      groom_hosts_title: "ເຈົ້າພາບຝ່າຍຊາຍ",
      bride_hosts_title: "ເຈົ້າພາບຝ່າຍຍິງ",
      groom_full: "ທ້າວ ແດນພູເຂົາ ສິງດາລາ",
      groom_sub: "( ຜູ້ເປັນລູກ ແລະ ຫຼານຊາຍ )",
      bride_full: "ນາງ ຂັນເງິນ ຄຳພັນທອງ",
      bride_sub: "( ຜູ້ເປັນລູກ ແລະ ຫຼານສາວ )",
      prose_1:
        "ພິທີສູ່ຂວັນຈະໄດ້ຈັດຂຶ້ນບ້ານເຈົ້າສາວບ້ານໂຕນໄຕ້ ( ຕໍ່ໜ້າຫ້ອງການຕາແສງກາງແສນ ) ໃນມື້ແຮມ 10 ຄ່ຳເດືອນ 2 ພສ 2569 ກົງກັບວັນຈັນທີ 1 ກຸມພາ 2027 ເວລາ 10 ໂມງ",
      prose_2:
        "ຫຼັງຈາກນັ້ນ 19:00 ເຊີນຮັບປະທານອາຫານ (ພັດຕະຄານຊຽງຂວາງໃໝ່) ເພື່ອເປັນສິລິມຸງຄຸນແກ່ຄູ່ສ້າງຄອບຄົວໃໝ່",
      cd_days: "ມື້",
      cd_hours: "ຊົ່ວໂມງ",
      cd_minutes: "ນາທີ",
      cd_seconds: "ວິນາທີ",
      cta_rsvp: "ຢືນຢັນການຮ່ວມງານ (RSVP)",
      cta_calendar: "+ ເພີ່ມໃສ່ປະຕິທິນ",
      couple_title: "ຄູ່ບ່າວສາວ & ຄວາມຮັກ",
      couple_subtitle: "ສອງຫົວໃຈລວມເປັນໜຶ່ງ ເລີ່ມຕົ້ນການເດີນທາງບົດໃໝ່ຮ່ວມກັນໃນວັນທີ 01.02.2027",
      love_quote:
        "“ທຸກຄວາມຊົງຈຳທີ່ງົດງາມ ເລີ່ມຕົ້ນຈາກຄວາມຮັກ, ຄວາມເຂົ້າໃຈ ແລະ ການກ້າວເດີນຄຽງຄູ່ກັນຕະຫຼອດໄປ”",
      groom_role_label: "ເຈົ້າບ່າວ • THE GROOM",
      bride_role_label: "ເຈົ້າສາວ • THE BRIDE",
      groom_display_en: "Danphoukhao Singdala",
      bride_display_en: "Khanngern Khamphanthong",
      studio_caption: "Forever begins on 01 February 2027",
      schedule_title: "ກຳນົດການງານມຸງຄຸນ",
      lunar_date_sub: "ມື້ແຮມ 10 ຄ່ຳ ເດືອນ 2 ພ.ສ 2569 ກົງກັບ ວັນຈັນ ທີ 1 ກຸມພາ 2027",
      baci_photo_kicker: "Traditional Lao Baci",
      baci_photo_caption: "ພິທີສູ່ຂວັນ & ຜູກແຂນອວຍພອນ",
      morning_badge: "ພິທີຕອນເຊົ້າ",
      morning_title: "ພິທີສູ່ຂວັນ — ບ້ານເຈົ້າສາວ ບ້ານໂຕນໄຕ້",
      morning_desc:
        "ຈັດຂຶ້ນທີ່ ບ້ານເຈົ້າສາວ ບ້ານໂຕນໄຕ້ (ຕໍ່ໜ້າຫ້ອງການຕາແສງກາງແສນ) ເວລາ 10:00 ໂມງ ເພື່ອຜູກແຂນອວຍພອນໃຫ້ແກ່ຄູ່ບ່າວສາວ.",
      evening_badge: "ງານລ້ຽງຕອນແລງ",
      evening_title: "ເຊີນຮັບປະທານອາຫານ — ພັດຕະຄານ ຊຽງຂວາງໃໝ່",
      evening_desc:
        "ເວລາ 19:00 ໂມງ ຂໍເຊີນທ່ານຮ່ວມຮັບປະທານອາຫານຄ່ຳທີ່ ພັດຕະຄານ ຊຽງຂວາງໃໝ່ ເພື່ອເປັນສິລິມຸງຄຸນແກ່ຄູ່ສ້າງຄອບຄົວໃໝ່.",
      dresscode_title: "ໂທນສີທີມງານ (Theme & Dress Code)",
      dresscode_desc: "ຂໍເຊີນແຂກຮ່ວມແຕ່ງກາຍໃນໂທນສີແດງ, ສີຄຳ ຫຼື ສີຂາວ ເພື່ອໃຫ້ເຂົ້າກັບບັນຍາກາດງານ",
      color_red: "ແດງສົດ (Crimson Red)",
      color_burgundy: "ແດງເຂັ້ມ (Deep Ruby)",
      color_gold: "ຄຳແຊມເປນ (Champagne Gold)",
      color_white: "ຂາວບໍລິສຸດ (Pure White)",
      gallery_title: "ອາລະບັ້ມຮູບພາບ Pre-Wedding",
      gallery_hint: "ກົດທີ່ຮູບພາບເພື່ອຂະຫຍາຍເບິ່ງແບບເຕັມຈໍ ແລະ ເລື່ອນຊ້າຍ-ຂວາເພື່ອຊົມຮູບຖັດໄປ",
      cap_royal: "ແດງ-ຄຳ ອັນສະຫງ່າງາມ",
      cap_outdoor: "ກາງແຈ້ງ & ແສງອາລຸນ",
      cap_baci: "ພິທີສູ່ຂວັນລາວ",
      cap_studio: "ຮອຍຍິ້ມແຫ່ງຄວາມສຸກ",
      venue_title: "ສະຖານທີ່ຈັດງານທັງ 2 ຊ່ວງ",
      venue_1_pill: "10:00 AM • ພິທີສູ່ຂວັນ",
      venue_1_name: "ບ້ານເຈົ້າສາວ ບ້ານໂຕນໄຕ້",
      venue_1_addr: "ຕໍ່ໜ້າຫ້ອງການຕາແສງກາງແສນ — ວັນຈັນ ທີ 1 ກຸມພາ 2027 ເວລາ 10:00 ໂມງ",
      venue_2_pill: "19:00 PM • ຮັບປະທານອາຫານ",
      venue_2_name: "ພັດຕະຄານ ຊຽງຂວາງໃໝ່",
      venue_2_addr: "ງານລ້ຽງສະຫຼອງມຸງຄຸນສົມລົດ — ວັນຈັນ ທີ 1 ກຸມພາ 2027 ເວລາ 19:00 ໂມງ",
      open_maps: "ເປີດແຜນທີ່ Google Maps",
      open_gift_btn: "ມອບຂອງຂວັນອອນລາຍ (QR)",
      gift_section_title: "ມອບຂອງຂວັນ & ສະແດງຄວາມຍິນດີອອນລາຍ",
      gift_section_desc: "ສຳລັບແຂກທີ່ຢູ່ໄກ ຫຼື ບໍ່ສະດວກເດີນທາງມາຮ່ວມງານ ສາມາດສະແກນ QR ໂຄດດ້ານລຸ່ມໄດ້ເລີຍ",
      qr_groom_badge: "ເຈົ້າບ່າວ • BCEL One",
      qr_bride_badge: "ເຈົ້າສາວ • LDB Bank",
      qr_download: "ບັນທຶກຮູບ QR",
      qr_enlarge: "ຂະຫຍາຍເບິ່ງ",
      qr_scan_tip: "ຮອງຮັບການໂອນຂ້າມທະນາຄານຜ່ານ LAPNet (LAO QR) ທຸກທະນາຄານ",
      qr_tab_bcel: "BCEL One (ເຈົ້າບ່າວ)",
      qr_tab_ldb: "LDB Bank (ເຈົ້າສາວ)",
      rsvp_title: "ຕອບຮັບຮ່ວມງານ & ຂຽນຄຳອວຍພອນ",
      rsvp_subtitle:
        "ກະລຸນາຕອບຮັບການເຂົ້າຮ່ວມງານວັນທີ 01.02.2027 ເພື່ອໃຫ້ຄອບຄົວ ສິງດາລາ & ຄຳພັນທອງ ໄດ້ຕ້ອນຮັບທ່ານຢ່າງອົບອຸ່ນ",
      form_name: "ຊື່ ແລະ ນາມສະກຸນ *",
      form_status: "ການເຂົ້າຮ່ວມ *",
      opt_yes: "ຍິນດີເຂົ້າຮ່ວມງານ",
      opt_no: "ບໍ່ສະດວກ (ສົ່ງຄຳອວຍພອນ)",
      form_count: "ຈຳນວນແຂກ (ຄົນ)",
      form_wish: "ຄຳອວຍພອນໃຫ້ ແດນພູເຂົາ & ຂັນເງິນ",
      form_submit: "ສົ່ງຄຳຕອບຮັບ & ຄຳອວຍພອນ",
      wishes_title: "ຄຳອວຍພອນຈາກແຂກ",
      footer_lao_names: "ທ້າວ ແດນພູເຂົາ ສິງດາລາ & ນາງ ຂັນເງິນ ຄຳພັນທອງ",
      footer_note: "( ຂໍອະໄພທີ່ບໍ່ໄດ້ມາຮຽນເຊີນທ່ານ ດ້ວຍຕົນເອງ )",
      host_tool_toggle: "ເຄື່ອງມືສຳລັບເຈົ້າພາບ: ສ້າງລິ້ງບັດເຊີນຕາມຊື່ແຂກ (ໃສ່ໃນກອບສີຂາວ)",
      host_copy_btn: "ສ້າງ & ກັອບປີ້ລິ້ງ",
      host_open_test: "ເປີດທົດສອບ",
      gift_title: "ມອບຂອງຂວັນອອນລາຍ",
      gift_desc: "ສຳລັບແຂກທີ່ຢູ່ໄກ ຫຼື ບໍ່ສະດວກເດີນທາງມາຮ່ວມງານ"
    },
    en: {
      cover_kicker: "WEDDING INVITATION OF",
      cover_invite_label: "INVITATION",
      cover_lao_couple: "Danphoukhao Singdala & Khanngern Khamphanthong",
      cover_venue_inline: "Xiengkhuang Mai Restaurant",
      apology_note: "( We apologize for not being able to invite you in person )",
      open_btn: "Open Invitation",
      nav_invite: "Invitation",
      nav_couple: "Couple",
      nav_schedule: "Schedule",
      nav_gallery: "Gallery",
      nav_venue: "Venues",
      nav_gift: "Gift QR",
      nav_rsvp: "RSVP",
      hero_save_date: "SAVE THE DATE • 01.02.2027",
      scroll_down: "Scroll",
      card_heading_lao: "Wedding Invitation",
      cordially_inviting: "Cordially Inviting",
      groom_hosts_title: "Groom's Hosts",
      bride_hosts_title: "Bride's Hosts",
      groom_full: "Danphoukhao Singdala",
      groom_sub: "( Beloved Son & Nephew )",
      bride_full: "Khanngern Khamphanthong",
      bride_sub: "( Beloved Daughter & Niece )",
      prose_1:
        "The Baci blessing ceremony will take place at the Bride's residence in Ban Ton Tai (opposite Taseng Kangsaen Office) on Monday, 1 February 2027 at 10:00 AM.",
      prose_2:
        "Afterwards at 19:00 PM, we warmly invite you to join the Wedding Dinner Reception at Xiengkhuang Mai Restaurant to celebrate the newlyweds.",
      cd_days: "Days",
      cd_hours: "Hours",
      cd_minutes: "Minutes",
      cd_seconds: "Seconds",
      cta_rsvp: "Confirm Attendance (RSVP)",
      cta_calendar: "+ Add to Calendar",
      couple_title: "The Happy Couple",
      couple_subtitle: "Two hearts becoming one, beginning our next chapter together on 01.02.2027",
      love_quote:
        "“Every beautiful memory begins with love, understanding, and walking hand in hand forever.”",
      groom_role_label: "THE GROOM",
      bride_role_label: "THE BRIDE",
      groom_display_en: "Singdala Family",
      bride_display_en: "Khamphanthong Family",
      studio_caption: "Forever begins on 01 February 2027",
      schedule_title: "Wedding Schedule",
      lunar_date_sub: "10th Waning Moon, 2nd Month B.E. 2569 — Monday, 1 February 2027",
      baci_photo_kicker: "Traditional Lao Baci",
      baci_photo_caption: "Blessing Ceremony & Wrist-Tying",
      morning_badge: "Morning Ceremony",
      morning_title: "Baci Ceremony — Ban Ton Tai",
      morning_desc:
        "Held at the Bride's residence, Ban Ton Tai (opposite Taseng Kangsaen Office) at 10:00 AM for traditional blessings.",
      evening_badge: "Evening Reception",
      evening_title: "Dinner Reception — Xiengkhuang Mai Restaurant",
      evening_desc:
        "At 19:00 PM, please join us for dinner and celebration at Xiengkhuang Mai Restaurant in honor of Dan & Khan.",
      dresscode_title: "Theme & Dress Code",
      dresscode_desc: "We kindly suggest attire in crimson red, champagne gold, or pure white to match our celebration",
      color_red: "Crimson Red",
      color_burgundy: "Deep Ruby",
      color_gold: "Champagne Gold",
      color_white: "Pure White",
      gallery_title: "Pre-Wedding Gallery",
      gallery_hint: "Tap any image to view full screen, or swipe left and right to browse",
      cap_royal: "Royal Crimson & Gold",
      cap_outdoor: "Sunlit Colonnade",
      cap_baci: "Traditional Lao Baci",
      cap_studio: "Joyful Studio Smile",
      venue_title: "Ceremony & Reception Venues",
      venue_1_pill: "10:00 AM • Baci Ceremony",
      venue_1_name: "Bride's Home, Ban Ton Tai",
      venue_1_addr: "Opposite Taseng Kangsaen Office — Monday, 1 February 2027 at 10:00 AM",
      venue_2_pill: "19:00 PM • Dinner Reception",
      venue_2_name: "Xiengkhuang Mai Restaurant",
      venue_2_addr: "Wedding Dinner Celebration — Monday, 1 February 2027 at 19:00 PM",
      open_maps: "Open in Google Maps",
      open_gift_btn: "Online Gift (QR)",
      gift_section_title: "Online Wedding Gift",
      gift_section_desc: "For guests afar or unable to attend in person, you may send your blessings via LAO QR below.",
      qr_groom_badge: "Groom • BCEL One",
      qr_bride_badge: "Bride • LDB Bank",
      qr_download: "Save QR Image",
      qr_enlarge: "Enlarge QR",
      qr_scan_tip: "Supports interbank transfers via LAPNet (LAO QR) across all Lao banks",
      qr_tab_bcel: "BCEL One (Groom)",
      qr_tab_ldb: "LDB Bank (Bride)",
      rsvp_title: "RSVP & Guest Wishes",
      rsvp_subtitle:
        "Kindly confirm your attendance for 01.02.2027 so the Singdala & Khamphanthong families can welcome you warmly.",
      form_name: "Full Name *",
      form_status: "Attendance *",
      opt_yes: "Joyfully Accepts",
      opt_no: "Regretfully Declines (Send Wishes)",
      form_count: "Number of Guests",
      form_wish: "Wishes for Dan & Khan",
      form_submit: "Send RSVP & Wishes",
      wishes_title: "Wishes from Guests",
      footer_lao_names: "Danphoukhao Singdala & Khanngern Khamphanthong",
      footer_note: "( We apologize for not inviting you in person )",
      host_tool_toggle: "Host Tool: Generate Personalized Guest Link (White Name Box)",
      host_copy_btn: "Generate & Copy",
      host_open_test: "Test Link",
      gift_title: "Online Wedding Gift",
      gift_desc: "For guests afar or unable to attend in person"
    }
  };

  let currentLang = "lo";
  const bgMusic = document.getElementById("bgMusic");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  let isMusicPlaying = false;

  // Always start at top on refresh
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);
  document.body.classList.add("locked");

  // 1. Personalized Guest Name from URL (?guest=...)
  const params = new URLSearchParams(window.location.search);
  const guestParam = params.get("guest")?.trim();
  const displayGuest = guestParam || "ແຂກຜູ້ມີກຽດ";

  const guestNameCover = document.getElementById("guestNameCover");
  const guestNameInline = document.getElementById("guestNameInline");
  const rsvpNameInput = document.getElementById("rsvpName");

  guestNameCover.textContent = displayGuest;
  guestNameInline.textContent = displayGuest;
  if (guestParam) {
    rsvpNameInput.value = guestParam;
  }

  // 2. Open Cover Overlay
  const coverOverlay = document.getElementById("coverOverlay");
  const openInviteBtn = document.getElementById("openInviteBtn");

  openInviteBtn.addEventListener("click", () => {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    coverOverlay.classList.add("opened");
    document.body.classList.remove("locked");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.querySelectorAll("#invitation .reveal").forEach((el) => el.classList.add("visible"));
    startMusic();
  });

  // 3. Render Hosts & Language Toggle (LA / EN)
  const langToggleBtn = document.getElementById("langToggleBtn");
  const groomHostsList = document.getElementById("groomHostsList");
  const brideHostsList = document.getElementById("brideHostsList");

  function renderHosts(lang) {
    groomHostsList.innerHTML = "";
    brideHostsList.innerHTML = "";

    hostsData[lang].groom.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      groomHostsList.appendChild(li);
    });

    hostsData[lang].bride.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      brideHostsList.appendChild(li);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    langToggleBtn.textContent = lang === "lo" ? "EN" : "ລາວ";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    renderHosts(lang);

    if (!guestParam) {
      const defaultGuest = lang === "lo" ? "ແຂກຜູ້ມີກຽດ" : "Honored Guest";
      guestNameCover.textContent = defaultGuest;
      guestNameInline.textContent = defaultGuest;
    }

    renderWishes();

    if (!lightboxModal.hidden) {
      updateLightboxView();
    }
  }

  langToggleBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "lo" ? "en" : "lo");
  });

  // 4. Background Music Player
  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    musicToggleBtn.classList.toggle("active", playing);
    musicToggleBtn.setAttribute("aria-pressed", String(playing));
  }

  async function startMusic() {
    if (!bgMusic) return;
    try {
      bgMusic.volume = 0.6;
      await bgMusic.play();
      updateMusicUI(true);
    } catch {
      updateMusicUI(false);
    }
  }

  function stopMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    updateMusicUI(false);
  }

  musicToggleBtn.addEventListener("click", () => {
    if (isMusicPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  // 5. Countdown Timer
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, WEDDING_DATE.getTime() - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, "0");
    cdHours.textContent = String(hours).padStart(2, "0");
    cdMinutes.textContent = String(mins).padStart(2, "0");
    cdSeconds.textContent = String(secs).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 6. Add to Calendar (.ics)
  document.getElementById("addToCalendarBtn").addEventListener("click", () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Dan & Khan Wedding Invitation//LA//EN",
      "BEGIN:VEVENT",
      "DTSTART:20270201T030000Z",
      "DTEND:20270201T150000Z",
      "SUMMARY:Wedding Ceremony - Danphoukhao & Khanngern (Dan & Khan)",
      "LOCATION:Ban Ton Tai (10:00) & Xiengkhuang Mai Restaurant (19:00)",
      "DESCRIPTION:10:00 AM Baci Ceremony at Ban Ton Tai (opposite Taseng Kangsaen Office) - https://maps.app.goo.gl/Sh8y5H4LxsD4XE8p8?g_st=ic\\n19:00 PM Dinner Reception at Xiengkhuang Mai Restaurant - https://maps.app.goo.gl/wKNBonJmSpJ96VSR6?g_st=ic",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dan-khan-wedding-01-02-2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // 7. RSVP Form & Guestbook
  const defaultWishes = [
    {
      name: "ທ້າວ ວິໄລພອນ & ຄອບຄົວ",
      status: "attending",
      count: "2",
      wish: "ຂໍອວຍພອນໃຫ້ ແດນພູເຂົາ & ຂັນເງິນ ມີຄວາມສຸກ, ຮັກແພງກັນໝັ້ນຄົງຕະຫຼອດໄປເດີ!"
    },
    {
      name: "ນາງ ແກ້ວມະນີ",
      status: "attending",
      count: "1",
      wish: "ຍິນດີນຳຫຼາຍໆເດີ 01.02.2027 ຈະໄປຮ່ວມສະແດງຄວາມຍິນດີທີ່ ພັດຕະຄານ ຊຽງຂວາງໃໝ່ ແນ່ນອນ!"
    }
  ];

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length ? saved : defaultWishes;
    } catch {
      return defaultWishes;
    }
  }

  function renderWishes() {
    const wishes = loadWishes();
    const list = document.getElementById("wishesList");
    const countPill = document.getElementById("wishCountPill");
    list.innerHTML = "";
    countPill.textContent = String(wishes.length);

    wishes.forEach((item) => {
      const card = document.createElement("div");
      card.className = "wish-item";

      const meta = document.createElement("div");
      meta.className = "wish-meta";

      const author = document.createElement("strong");
      author.textContent = item.name;

      const badge = document.createElement("span");
      badge.className = "wish-status";
      badge.textContent =
        item.status === "attending"
          ? currentLang === "lo"
            ? `ຮ່ວມງານ (${item.count} ຄົນ)`
            : `Attending (${item.count})`
          : currentLang === "lo"
            ? "ສົ່ງຄຳອວຍພອນ"
            : "Wishes";

      meta.appendChild(author);
      meta.appendChild(badge);

      const message = document.createElement("p");
      message.textContent =
        item.wish || (currentLang === "lo" ? "ຂໍສະແດງຄວາມຍິນດີນຳ Dan & Khan!" : "Warmest congratulations to Dan & Khan!");

      card.appendChild(meta);
      card.appendChild(message);
      list.appendChild(card);
    });
  }

  const rsvpStatus = document.getElementById("rsvpStatus");
  const guestCountGroup = document.getElementById("guestCountGroup");

  rsvpStatus.addEventListener("change", () => {
    guestCountGroup.style.display = rsvpStatus.value === "attending" ? "block" : "none";
  });

  document.getElementById("rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = rsvpNameInput.value.trim();
    const status = rsvpStatus.value;
    const count = document.getElementById("rsvpCount").value;
    const wish = document.getElementById("rsvpWish").value.trim();
    const feedback = document.getElementById("formFeedback");

    if (!name) return;

    const wishes = loadWishes();
    wishes.unshift({ name, status, count, wish });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }

    renderWishes();
    e.target.reset();
    if (guestParam) rsvpNameInput.value = guestParam;
    guestCountGroup.style.display = "block";
    feedback.textContent =
      currentLang === "lo"
        ? "✓ ຂອບໃຈ! ບັນທຶກການຕອບຮັບ ແລະ ຄຳອວຍພອນຂອງທ່ານແລ້ວ."
        : "✓ Thank you! Your RSVP and wishes have been recorded.";
  });

  renderWishes();

  // 8. Pre-Wedding Gallery & Lightbox
  const galleryItems = Array.from(document.querySelectorAll("#galleryGrid .gallery-item"));
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxPreview = document.getElementById("lightboxPreview");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let currentLightboxIndex = 0;

  function getVisibleGalleryItems() {
    return galleryItems;
  }

  function updateLightboxView() {
    const visible = getVisibleGalleryItems();
    if (!visible.length) return;
    currentLightboxIndex = (currentLightboxIndex + visible.length) % visible.length;
    const item = visible[currentLightboxIndex];

    const imgPath = item.getAttribute("data-img");
    const caption =
      currentLang === "lo"
        ? item.getAttribute("data-caption-lo") || ""
        : item.getAttribute("data-caption-en") || "";

    lightboxPreview.innerHTML = "";
    const img = document.createElement("img");
    img.src = imgPath;
    img.alt = caption;
    lightboxPreview.appendChild(img);

    lightboxCaption.textContent = caption;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${visible.length}`;
  }

  function openLightboxForItem(item) {
    const visible = getVisibleGalleryItems();
    currentLightboxIndex = Math.max(0, visible.indexOf(item));
    updateLightboxView();
    openModal(lightboxModal);
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightboxForItem(item));
  });

  lightboxPrev.addEventListener("click", () => {
    currentLightboxIndex -= 1;
    updateLightboxView();
  });

  lightboxNext.addEventListener("click", () => {
    currentLightboxIndex += 1;
    updateLightboxView();
  });

  // Touch swipe inside lightbox
  let touchStartX = 0;
  lightboxPreview.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightboxPreview.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 40) {
        currentLightboxIndex += dx < 0 ? 1 : -1;
        updateLightboxView();
      }
    },
    { passive: true }
  );

  // 9. Gift QR Modal & Tab Switcher
  const giftModal = document.getElementById("giftModal");
  const giftTabs = Array.from(document.querySelectorAll("[data-qr-tab]"));
  const giftPanels = Array.from(document.querySelectorAll("[data-qr-panel]"));

  function activateGiftTab(tabName) {
    giftTabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-qr-tab") === tabName;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });
    giftPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-qr-panel") !== tabName;
    });
  }

  giftTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateGiftTab(tab.getAttribute("data-qr-tab")));
  });

  document.getElementById("openGiftBtn").addEventListener("click", () => {
    activateGiftTab("bcel");
    openModal(giftModal);
  });

  document.querySelectorAll("[data-open-qr-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateGiftTab(btn.getAttribute("data-open-qr-modal"));
      openModal(giftModal);
    });
  });

  function openModal(modal) {
    modal.hidden = false;
  }

  function closeModal(modal) {
    modal.hidden = true;
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      closeModal(giftModal);
      closeModal(lightboxModal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(giftModal);
      closeModal(lightboxModal);
    } else if (!lightboxModal.hidden) {
      if (e.key === "ArrowLeft") {
        currentLightboxIndex -= 1;
        updateLightboxView();
      } else if (e.key === "ArrowRight") {
        currentLightboxIndex += 1;
        updateLightboxView();
      }
    }
  });

  // 10. Enhanced Host Personalized Link Generator
  const hostGuestInput = document.getElementById("hostGuestInput");
  const hostResultRow = document.getElementById("hostResultRow");
  const hostPreviewUrl = document.getElementById("hostPreviewUrl");
  const hostOpenTestLink = document.getElementById("hostOpenTestLink");

  document.getElementById("copyGuestLinkBtn").addEventListener("click", async () => {
    const guest = hostGuestInput.value.trim();
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    if (guest) {
      url.searchParams.set("guest", guest);
    }
    const finalUrl = url.toString();
    hostResultRow.hidden = false;
    hostOpenTestLink.href = finalUrl;
    hostPreviewUrl.textContent = finalUrl;

    try {
      await navigator.clipboard.writeText(finalUrl);
      hostPreviewUrl.textContent =
        currentLang === "lo" ? `✓ ກັອບປີ້ແລ້ວ: ${finalUrl}` : `✓ Copied: ${finalUrl}`;
    } catch {
      // Clipboard may be restricted on file:// protocol
    }
  });

  // 11. Floating Petals
  const petalsLayer = document.getElementById("petalsLayer");
  for (let i = 0; i < 12; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${9 + Math.random() * 9}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petal.style.transform = `scale(${0.65 + Math.random() * 0.6})`;
    petalsLayer.appendChild(petal);
  }

  // 12. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 13. ScrollSpy for Active Nav Link (Desktop & Mobile Bottom Nav)
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinksAll = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .mobile-bottom-nav a[href^="#"]'));

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinksAll.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((sec) => spyObserver.observe(sec));
})();
