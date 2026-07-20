/* Талын Наран — interactions & i18n */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── i18n dictionary ─────────────────────── */
  var i18n = {
    mn: {
      brand: "Талын Наран",
      nav_about: "Бидний тухай", nav_gers: "Гэр буудал", nav_act: "Үйл ажиллагаа",
      nav_gallery: "Зургийн цомог", nav_contact: "Холбоо барих", nav_book: "Захиалах",
      hero_eyebrow: "Горхи-Тэрэлжийн байгалийн цогцолбор",
      hero_title: "Тэнгэрийн дор,<br><em>талын дунд</em>",
      hero_sub: "Хотын шуугианаас хол — уулын цэвэр агаар, оддын гэрэл, монгол гэрийн дулаан уур амьсгал таныг хүлээж байна.",
      hero_cta1: "Захиалга өгөх", hero_cta2: "Гэр буудал үзэх",
      about_eyebrow: "Бидний тухай",
      about_title: "Байгальтай ойр,<br>сэтгэлд дулаан",
      about_lead: "«Талын Наран» амралтын газар нь Улаанбаатар хотоос 65 км-т, Горхи-Тэрэлжийн байгалийн цогцолборт байрладаг. Бид 2014 оноос хойш зочдоо монгол ёс заншил, тал нутгийн амар амгаланг мэдрүүлсээр ирсэн.",
      about_body: "Уламжлалт хийцээр урласан гэр бүр орчин үеийн тав тухтай хослон, Туул голын хөндий рүү харсан үзэсгэлэнт байршилтай. Манай тогооч нар нутгийн түүхий эдээр монгол болон европ хоолны сонголт бэлтгэнэ.",
      stat_gers: "Тохилог гэр", stat_years: "Жилийн туршлага",
      stat_guests: "Сэтгэл хангалуун зочид", stat_stars: "Одтой шөнө",
      gers_eyebrow: "Гэр буудал", gers_title: "Таны амралтын орон зай",
      gers_lead: "Гурван төрлийн байрнаас өөрт тохирохоо сонгоорой. Бүх үнэд өглөөний цай багтсан.",
      ger1_name: "Уламжлалт гэр",
      ger1_desc: "Мод сийлбэртэй жинхэнэ монгол гэр. Зуухтай, дулаан хөнжилтэй — 2-4 хүнд тохиромжтой.",
      ger1_amenities: ["4 ор", "Түүдэг зуух", "Нийтийн үйлчилгээ"],
      ger2_name: "Дэлюкс гэр",
      ger2_desc: "Өргөн зайтай, хувийн угаалгын өрөөтэй тансаг гэр. Голын хөндий рүү харсан байршилтай.",
      ger2_amenities: ["2 том ор", "Хувийн 00", "Халаалттай шал"],
      ger3_name: "Гэр бүлийн багц",
      ger3_desc: "Хоорондоо ойрхон хоёр гэр — том гэр бүл, найзуудын хамт олонд төгс сонголт.",
      ger3_amenities: ["6-8 хүн", "Хоёр гэр", "Гал тогооны булан"],
      per_night: "/ хоног", book_now: "Захиалах", popular: "Эрэлттэй",
      act_eyebrow: "Үйл ажиллагаа", act_title: "Мартагдашгүй дурсамжууд",
      act1_t: "Морь унах аялал", act1_d: "Туршлагатай морьчны хамт тал нутгаар 1-3 цагийн аялал.",
      act2_t: "Сур харваа", act2_d: "Үндэсний сурын харваанд суралцаж, авьяасаа сорьцгооё.",
      act3_t: "Уулын явган аялал", act3_d: "Мэлхий хад, Арьяабал хийд рүү хөтөчтэй аялал.",
      act4_t: "Одод ажиглах", act4_d: "Гэрлийн бохирдолгүй тэнгэрт Сүүн замыг нүдээрээ үзээрэй.",
      act5_t: "Цагаан идээний өв", act5_d: "Айраг, ааруул, өрөм — нүүдэлчний идээг өөрөө бэлтгэж үзээрэй.",
      act6_t: "Гол дагасан амралт", act6_d: "Туул голын эрэг дээр зугаалж, түүдэг гал тойрон дуулцгаая.",
      gal_eyebrow: "Зургийн цомог", gal_title: "Талын дөрвөн улирал",
      gal1: "Нар жаргах мөч", gal2: "Оддын доорх гэр", gal3: "Туул голын хөндий",
      gal4: "Адуун сүрэг", gal5: "Тэрэлжийн уулс",
      q_eyebrow: "Зочдын сэтгэгдэл",
      q1_text: "Гэр бүлээрээ хоёр шөнө амарлаа. Хоол нь гайхалтай, үйлчилгээ нь дулаахан. Хүүхдүүд морь унаад л баяртай байсан!",
      q1_name: "Б. Оюунчимэг", q1_loc: "Улаанбаатар",
      q2_text: "The night sky here is unreal — we saw the Milky Way from our ger door. Deluxe ger was spotless and genuinely warm.",
      q2_name: "Sarah M.", q2_loc: "Австрали",
      q3_text: "Байгууллагынхаа 30 хүнийг авч очиход бүх зохион байгуулалт нь цэгцтэй байсан. Дараа жил заавал очно.",
      q3_name: "Д. Тэмүүлэн", q3_loc: "Дархан",
      book_eyebrow: "Захиалга",
      book_title: "Талын шөнө<br>таныг хүлээж байна",
      book_lead: "Хүсэлтээ илгээснээс хойш ажлын 24 цагийн дотор бид тантай холбогдож, захиалгыг баталгаажуулна.",
      book_perks: ["Үнэгүй зогсоол, Wi-Fi", "Өглөөний цай багтсан", "7 хоногийн өмнө үнэгүй цуцлалт"],
      f_name: "Таны нэр", f_phone: "Утасны дугаар", f_in: "Ирэх өдөр", f_out: "Буцах өдөр",
      f_guests: "Зочдын тоо", f_ger: "Гэрийн төрөл",
      f_msg: "Нэмэлт хүсэлт", f_opt: "(заавал биш)",
      f_submit: "Хүсэлт илгээх",
      f_error: "Одоор тэмдэглэсэн талбаруудыг бөглөнө үү.",
      f_success: "Баярлалаа! Таны хүсэлтийг хүлээн авлаа. Бид тун удахгүй холбогдох болно.",
      c_eyebrow: "Холбоо барих", c_title: "Хэрхэн хүрэх вэ?",
      c_lead: "Улаанбаатараас Тэрэлжийн чиглэлд 65 км — Мэлхий хаднаас 8 км зайд, Туул голын хөндийд байрлана. Зам бүхэлдээ хатуу хучилттай.",
      c_addr: "Горхи-Тэрэлж, Налайх дүүрэг, Улаанбаатар",
      c_hours: "Жилийн турш нээлттэй · 08:00–22:00",
      footer_tag: "Тэнгэрийн дор, талын дунд — 2014 оноос хойш",
      footer_rights: "Бүх эрх хуулиар хамгаалагдсан"
    },
    en: {
      brand: "Talyn Naran",
      nav_about: "About", nav_gers: "Gers & Rates", nav_act: "Activities",
      nav_gallery: "Gallery", nav_contact: "Contact", nav_book: "Book now",
      hero_eyebrow: "Gorkhi-Terelj National Park, Mongolia",
      hero_title: "Under the sky,<br><em>amid the steppe</em>",
      hero_sub: "Far from the city noise — crisp mountain air, starlit nights, and the warm embrace of a traditional Mongolian ger await you.",
      hero_cta1: "Book your stay", hero_cta2: "Explore our gers",
      about_eyebrow: "About us",
      about_title: "Close to nature,<br>warm at heart",
      about_lead: "Talyn Naran (“Steppe Sun”) resort lies 65 km from Ulaanbaatar, inside the Gorkhi-Terelj National Park. Since 2014 we have welcomed guests with Mongolian hospitality and the quiet calm of the steppe.",
      about_body: "Every hand-crafted ger pairs traditional artistry with modern comfort, overlooking the Tuul river valley. Our chefs prepare both Mongolian and European dishes from local ingredients.",
      stat_gers: "Comfortable gers", stat_years: "Years of experience",
      stat_guests: "Happy guests", stat_stars: "Starry nights",
      gers_eyebrow: "Accommodation", gers_title: "A space made for rest",
      gers_lead: "Choose from three types of stay. Breakfast is included in every rate.",
      ger1_name: "Classic ger",
      ger1_desc: "An authentic Mongolian ger with carved woodwork, a wood stove and warm bedding — ideal for 2-4 guests.",
      ger1_amenities: ["4 beds", "Wood stove", "Shared facilities"],
      ger2_name: "Deluxe ger",
      ger2_desc: "A spacious luxury ger with private bathroom, facing the river valley.",
      ger2_amenities: ["2 queen beds", "Private bath", "Heated floor"],
      ger3_name: "Family package",
      ger3_desc: "Two adjacent gers — perfect for large families or groups of friends.",
      ger3_amenities: ["6-8 guests", "Two gers", "Kitchenette"],
      per_night: "/ night", book_now: "Book", popular: "Popular",
      act_eyebrow: "Activities", act_title: "Memories that stay with you",
      act1_t: "Horseback riding", act1_d: "1-3 hour rides across the steppe with an experienced wrangler.",
      act2_t: "Archery", act2_d: "Learn traditional Mongolian archery and test your aim.",
      act3_t: "Mountain hiking", act3_d: "Guided treks to Turtle Rock and the Aryabal meditation temple.",
      act4_t: "Stargazing", act4_d: "See the Milky Way with your own eyes under a zero-light-pollution sky.",
      act5_t: "Dairy traditions", act5_d: "Airag, aaruul, urum — try your hand at nomadic dairy crafts.",
      act6_t: "Riverside leisure", act6_d: "Stroll along the Tuul river and sing around the evening campfire.",
      gal_eyebrow: "Gallery", gal_title: "Four seasons of the steppe",
      gal1: "Sunset hour", gal2: "A ger beneath the stars", gal3: "Tuul river valley",
      gal4: "Herd of horses", gal5: "Terelj mountains",
      q_eyebrow: "Guest words",
      q1_text: "We stayed two nights with the whole family. Wonderful food, warm service — the kids couldn’t stop smiling after the horse rides!",
      q1_name: "B. Oyunchimeg", q1_loc: "Ulaanbaatar",
      q2_text: "The night sky here is unreal — we saw the Milky Way from our ger door. Deluxe ger was spotless and genuinely warm.",
      q2_name: "Sarah M.", q2_loc: "Australia",
      q3_text: "Brought 30 colleagues for a company retreat and every detail was flawlessly organised. We’ll be back next year.",
      q3_name: "D. Temuulen", q3_loc: "Darkhan",
      book_eyebrow: "Booking",
      book_title: "A steppe night<br>is waiting for you",
      book_lead: "Send us a request and we will contact you within 24 working hours to confirm your reservation.",
      book_perks: ["Free parking & Wi-Fi", "Breakfast included", "Free cancellation up to 7 days"],
      f_name: "Your name", f_phone: "Phone number", f_in: "Check-in", f_out: "Check-out",
      f_guests: "Guests", f_ger: "Ger type",
      f_msg: "Special requests", f_opt: "(optional)",
      f_submit: "Send request",
      f_error: "Please fill in the required fields.",
      f_success: "Thank you! We received your request and will be in touch shortly.",
      c_eyebrow: "Contact", c_title: "How to find us",
      c_lead: "65 km from Ulaanbaatar towards Terelj — 8 km past Turtle Rock, in the Tuul river valley. The road is fully paved.",
      c_addr: "Gorkhi-Terelj, Nalaikh district, Ulaanbaatar",
      c_hours: "Open year-round · 08:00–22:00",
      footer_tag: "Under the sky, amid the steppe — since 2014",
      footer_rights: "All rights reserved"
    }
  };

  var currentLang = "mn";
  try {
    var saved = localStorage.getItem("tn-lang");
    if (saved === "en" || saved === "mn") currentLang = saved;
  } catch (e) { /* storage unavailable */ }

  function applyLang(lang) {
    var dict = i18n[lang];
    if (!dict) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-list]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-list");
      var items = dict[key];
      if (!Array.isArray(items)) return;
      var lis = el.querySelectorAll("li");
      items.forEach(function (text, i) {
        if (lis[i]) lis[i].textContent = text;
      });
    });

    document.querySelectorAll(".lang-toggle__opt").forEach(function (opt) {
      opt.classList.toggle("is-active", opt.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("tn-lang", lang); } catch (e) { /* ignore */ }
  }

  var langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLang(currentLang === "mn" ? "en" : "mn");
    });
  }
  if (currentLang !== "mn") applyLang(currentLang);

  /* ── Sticky nav ──────────────────────────── */
  var nav = document.getElementById("nav");
  var burger = document.getElementById("navBurger");
  var navLinks = document.getElementById("navLinks");

  function onScrollNav() {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ── Reveal on scroll (staggered) ────────── */
  document.querySelectorAll(".stagger").forEach(function (group) {
    group.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.setProperty("--reveal-delay", (i * 0.09) + "s");
    });
  });

  if ("IntersectionObserver" in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ── Hero parallax ───────────────────────── */
  var layers = document.querySelectorAll(".hero__layer");
  if (layers.length && !prefersReduced) {
    var ticking = false;
    var heroH = window.innerHeight;
    window.addEventListener("resize", function () { heroH = window.innerHeight; }, { passive: true });
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < heroH * 1.2) {
          layers.forEach(function (layer) {
            var depth = parseFloat(layer.getAttribute("data-depth")) || 0;
            layer.style.transform = "translate3d(0," + (y * depth * -0.4) + "px,0)";
          });
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ── Animated counters ───────────────────── */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReduced) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }
    var dur = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ── Nav active state ────────────────────── */
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll('.nav__links > a[href^="#"]:not(.btn)');
  if ("IntersectionObserver" in window && sections.length) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { sio.observe(s); });
  }

  /* ── Booking form ────────────────────────── */
  var form = document.getElementById("bookingForm");
  if (form) {
    var errorMsg = document.getElementById("formError");
    var successBox = document.getElementById("formSuccess");
    var submitBtn = document.getElementById("bkSubmit");

    var inEl = document.getElementById("bkIn");
    var outEl = document.getElementById("bkOut");
    var today = new Date().toISOString().slice(0, 10);
    if (inEl) inEl.min = today;
    if (outEl) outEl.min = today;
    if (inEl && outEl) {
      inEl.addEventListener("change", function () {
        if (inEl.value) outEl.min = inEl.value;
        if (outEl.value && outEl.value < inEl.value) outEl.value = inEl.value;
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = [];
      form.querySelectorAll("[required]").forEach(function (input) {
        var bad = !input.value.trim();
        input.classList.toggle("is-invalid", bad);
        if (bad) invalid.push(input);
      });
      if (invalid.length) {
        errorMsg.hidden = false;
        invalid[0].focus();
        return;
      }
      errorMsg.hidden = true;
      submitBtn.disabled = true;
      submitBtn.style.opacity = "0.6";

      /* Simulated submit — replace with a real endpoint when available */
      setTimeout(function () {
        Array.prototype.forEach.call(form.children, function (child) {
          if (child !== successBox) child.hidden = true;
        });
        successBox.hidden = false;
        successBox.querySelector("p").setAttribute("tabindex", "-1");
        successBox.querySelector("p").focus();
      }, 700);
    });

    form.querySelectorAll("[required]").forEach(function (input) {
      input.addEventListener("input", function () {
        input.classList.remove("is-invalid");
      });
    });
  }
})();
