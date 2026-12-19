(function () {
  "use strict";

  var translations = {
    fr: {
      nav_label: "Navigation", lang_label: "Langue", theme_label: "Changer de thème", profile_label: "Initiales de Takwa Houas",
      nav_skills: "Compétences", nav_education: "Formation", nav_experience: "Expérience", nav_contact: "Contact",
      badge: "Recherche un stage PFE à partir de février 2028",
      role: "Étudiante en 2ème année de Licence en Business Computing – Business Intelligence",
      lead: "Étudiante à l'École Supérieure de l'Économie Numérique (ESEN Manouba), intéressée par les domaines du Business Computing et de la Business Intelligence. Je recherche un stage PFE à partir de février 2028.",
      btn_contact: "Me contacter", btn_linkedin: "Voir mon LinkedIn",
      skills_t: "Compétences", sk_lang: "Langages", sk_db: "Bases de données", sk_tools: "Outils", sk_soft: "Savoir-être", sk_langs: "Langues",
      soft1: "Esprit d'équipe", soft2: "Discipline", soft3: "Adaptabilité", soft4: "Sens des responsabilités",
      l_ar: "Arabe · langue maternelle", l_fr: "Français", l_en: "Anglais",
      edu_t: "Formation", e1_d: "09/2025 – Présent", e1_t: "2ème année de Licence en Business Computing", e1_s: "École Supérieure de l'Économie Numérique (ESEN Manouba)",
      e2_t: "Études secondaires", e2_s: "Lycée Hrairia 2, Tunis",
      exp_t: "Expérience et centres d'intérêt", experience_tag: "Expérience professionnelle", x_t: "Community Manager à temps partiel", x_s: "DIARI BAMMA · Small business", x_d: "Gestion du packaging, création de contenu et service client, en parallèle des études.",
      int_t: "Centres d'intérêt", i1: "Sport et fitness", i2: "Travaux manuels : crochet et activités créatives", i3: "Lecture", i4: "Langues et nouvelles cultures",
      contact_t: "Contact", avail: "À la recherche d'un stage de fin d'études (PFE) à partir de février 2028.", c_email: "Email", c_phone: "Téléphone", copy: "Copier", copied: "Copié !",
      form_title: "Envoyer un message", form_name: "Nom", form_email: "Adresse e-mail", form_message: "Message", form_name_ph: "Votre nom", form_email_ph: "Votre adresse e-mail", form_message_ph: "Écrivez votre message...", form_submit: "Vérifier le formulaire", form_error: "Veuillez remplir correctement tous les champs.", form_success: "Formulaire valide. Pour envoyer votre message, utilisez l'adresse e-mail affichée dans la section Contact.",
      footer: "© 2026 Takwa Houas"
    },
    en: {
      nav_label: "Navigation", lang_label: "Language", theme_label: "Change theme", profile_label: "Takwa Houas initials",
      nav_skills: "Skills", nav_education: "Education", nav_experience: "Experience", nav_contact: "Contact",
      badge: "Seeking a PFE internship from February 2028",
      role: "Second-year Business Computing undergraduate – Business Intelligence",
      lead: "Student at the Higher School of Digital Economy (ESEN Manouba), interested in Business Computing and Business Intelligence. Seeking a PFE internship starting in February 2028.",
      btn_contact: "Contact me", btn_linkedin: "View my LinkedIn",
      skills_t: "Skills", sk_lang: "Programming languages", sk_db: "Databases", sk_tools: "Tools", sk_soft: "Soft skills", sk_langs: "Languages",
      soft1: "Teamwork", soft2: "Discipline", soft3: "Adaptability", soft4: "Sense of responsibility",
      l_ar: "Arabic · native", l_fr: "French", l_en: "English",
      edu_t: "Education", e1_d: "09/2025 – Present", e1_t: "Second-year Bachelor's degree in Business Computing", e1_s: "Higher School of Digital Economy (ESEN Manouba)",
      e2_t: "Secondary education", e2_s: "Lycée Hrairia 2, Tunis",
      exp_t: "Experience and interests", experience_tag: "Professional experience", x_t: "Part-time Community Manager", x_s: "DIARI BAMMA · Small business", x_d: "Packaging management, content creation and customer service alongside my studies.",
      int_t: "Interests", i1: "Sports and fitness", i2: "Handcrafts: crochet and creative activities", i3: "Reading", i4: "Languages and new cultures",
      contact_t: "Contact", avail: "Seeking a final-year internship (PFE) from February 2028.", c_email: "Email", c_phone: "Phone", copy: "Copy", copied: "Copied!",
      form_title: "Send a message", form_name: "Name", form_email: "Email address", form_message: "Message", form_name_ph: "Your name", form_email_ph: "Your email address", form_message_ph: "Write your message...", form_submit: "Validate form", form_error: "Please complete all fields correctly.", form_success: "The form is valid. To send your message, use the email address shown in the Contact section.",
      footer: "© 2026 Takwa Houas"
    },
    ar: {
      nav_label: "التنقل", lang_label: "اللغة", theme_label: "تغيير المظهر", profile_label: "الأحرف الأولى من اسم تقوى حواس",
      nav_skills: "المهارات", nav_education: "التكوين", nav_experience: "الخبرة", nav_contact: "التواصل",
      badge: "أبحث عن تربص نهاية الدراسة ابتداءً من فبراير 2028",
      role: "طالبة بالسنة الثانية إجازة في Business Computing – ذكاء الأعمال",
      lead: "طالبة بالمدرسة العليا للاقتصاد الرقمي (ESEN منوبة)، مهتمة بمجالي الإعلامية التصرفية وذكاء الأعمال. أبحث عن تربص نهاية الدراسة ابتداءً من فبراير 2028.",
      btn_contact: "اتصل بي", btn_linkedin: "حسابي على LinkedIn",
      skills_t: "المهارات", sk_lang: "لغات البرمجة", sk_db: "قواعد البيانات", sk_tools: "الأدوات", sk_soft: "المهارات الشخصية", sk_langs: "اللغات",
      soft1: "روح الفريق", soft2: "الانضباط", soft3: "القدرة على التكيف", soft4: "روح المسؤولية",
      l_ar: "العربية · اللغة الأم", l_fr: "الفرنسية", l_en: "الإنجليزية",
      edu_t: "التكوين", e1_d: "09/2025 – إلى اليوم", e1_t: "السنة الثانية إجازة في Business Computing", e1_s: "المدرسة العليا للاقتصاد الرقمي (ESEN منوبة)",
      e2_t: "التعليم الثانوي", e2_s: "معهد الحرايرية 2، تونس",
      exp_t: "الخبرة ومراكز الاهتمام", experience_tag: "الخبرة المهنية", x_t: "مسؤولة إدارة صفحات التواصل الاجتماعي بدوام جزئي", x_s: "DIARI BAMMA · مشروع تجاري صغير", x_d: "العناية بالتغليف، إنشاء المحتوى وخدمة الحرفاء بالتوازي مع الدراسة.",
      int_t: "مراكز الاهتمام", i1: "الرياضة واللياقة البدنية", i2: "الأعمال اليدوية: الكروشيه والأنشطة الإبداعية", i3: "القراءة", i4: "اللغات والثقافات الجديدة",
      contact_t: "التواصل", avail: "أبحث عن تربص نهاية الدراسة (PFE) ابتداءً من فبراير 2028.", c_email: "البريد الإلكتروني", c_phone: "الهاتف", copy: "نسخ", copied: "تم النسخ!",
      form_title: "إرسال رسالة", form_name: "الاسم", form_email: "البريد الإلكتروني", form_message: "الرسالة", form_name_ph: "اسمك", form_email_ph: "بريدك الإلكتروني", form_message_ph: "اكتب رسالتك...", form_submit: "التحقق من الاستمارة", form_error: "يرجى إدخال جميع المعلومات بشكل صحيح.", form_success: "الاستمارة صحيحة. لإرسال رسالتك، استعمل البريد الإلكتروني الموجود في قسم التواصل.",
      footer: "© 2026 تقوى حواس"
    }
  };

  var root = document.documentElement;
  var currentLanguage = "fr";

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (error) { return null; }
  }

  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (error) { /* Storage may be disabled. */ }
  }

  function applyLanguage(language) {
    if (!translations[language]) language = "fr";
    currentLanguage = language;
    var dictionary = translations[language];
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var key = element.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
      var key = element.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.setAttribute("aria-label", dictionary[key]);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      var key = element.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.setAttribute("placeholder", dictionary[key]);
    });

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === language ? "true" : "false");
    });
    storageSet("takwa-portfolio-lang", language);
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-lang"));
    });
  });

  /* Light/dark theme toggle. */
  var themeButton = document.getElementById("themeBtn");
  var colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
  function isDarkTheme() {
    var chosenTheme = root.getAttribute("data-theme");
    return chosenTheme ? chosenTheme === "dark" : colorScheme.matches;
  }
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var nextTheme = isDarkTheme() ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      storageSet("takwa-portfolio-theme", nextTheme);
      drawParticles();
    });
  }

  /* Copy email, phone number and LinkedIn address. */
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-copy"));
      if (!target) return;
      var value = target.textContent.trim();
      function showCopied() {
        button.textContent = translations[currentLanguage].copied;
        window.setTimeout(function () {
          button.textContent = translations[currentLanguage].copy;
        }, 1500);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(showCopied).catch(function () {
          button.textContent = value;
        });
      } else {
        var temporaryInput = document.createElement("textarea");
        temporaryInput.value = value;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "absolute";
        temporaryInput.style.left = "-9999px";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        try { document.execCommand("copy"); showCopied(); } catch (error) { /* Manual copy remains possible. */ }
        temporaryInput.remove();
      }
    });
  });

  /* Client-side contact form validation. The form does not send mail to a server. */
  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      formStatus.classList.remove("error");
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        formStatus.textContent = translations[currentLanguage].form_error;
        formStatus.classList.add("error");
        return;
      }
      formStatus.textContent = translations[currentLanguage].form_success;
    });
  }

  /* Decorative particle background, respecting reduced-motion preferences. */
  var canvas = document.getElementById("bg");
  var context = canvas ? canvas.getContext("2d") : null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var width = 0;
  var height = 0;
  var particles = [];
  var pointer = { x: -1000, y: -1000 };
  var dotColor = "79,70,229";
  var accentColor = "14,165,233";

  function updateParticleColors() {
    var styles = window.getComputedStyle(root);
    dotColor = styles.getPropertyValue("--dot").trim() || dotColor;
    accentColor = styles.getPropertyValue("--dot2").trim() || accentColor;
  }

  function resizeCanvas() {
    if (!canvas || !context) return;
    var pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    var count = Math.round(Math.min(85, (width * height) / 18000));
    if (width < 600) count = Math.round(count * 0.55);
    particles = [];
    for (var i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 1 + Math.random() * 1.4,
        accent: Math.random() < 0.3
      });
    }
    if (reduceMotion) drawParticles();
  }

  function drawParticles() {
    if (!context) return;
    updateParticleColors();
    context.clearRect(0, 0, width, height);
    var dark = isDarkTheme();
    var opacity = dark ? 0.72 : 0.45;
    for (var i = 0; i < particles.length; i += 1) {
      var particle = particles[i];
      var color = particle.accent ? accentColor : dotColor;
      context.fillStyle = "rgba(" + color + "," + opacity + ")";
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
      for (var j = i + 1; j < particles.length; j += 1) {
        var other = particles[j];
        var dx = particle.x - other.x;
        var dy = particle.y - other.y;
        var distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < 10000) {
          context.strokeStyle = "rgba(" + dotColor + "," + ((1 - distanceSquared / 10000) * (dark ? 0.28 : 0.18)) + ")";
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    }
  }

  function moveParticles() {
    for (var i = 0; i < particles.length; i += 1) {
      var particle = particles[i];
      var dx = particle.x - pointer.x;
      var dy = particle.y - pointer.y;
      var distanceSquared = dx * dx + dy * dy;
      if (distanceSquared < 14400 && distanceSquared > 1) {
        var distance = Math.sqrt(distanceSquared);
        var force = (1 - distanceSquared / 14400) * 0.04;
        particle.vx += (dx / distance) * force;
        particle.vy += (dy / distance) * force;
      }
      particle.vx *= 0.996;
      particle.vy *= 0.996;
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < -10) particle.x = width + 10;
      if (particle.x > width + 10) particle.x = -10;
      if (particle.y < -10) particle.y = height + 10;
      if (particle.y > height + 10) particle.y = -10;
    }
  }

  function animate() {
    if (!document.hidden) {
      moveParticles();
      drawParticles();
    }
    window.requestAnimationFrame(animate);
  }

  if (canvas && context) {
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    });
    window.addEventListener("mouseleave", function () {
      pointer.x = -1000;
      pointer.y = -1000;
    });
    resizeCanvas();
    if (!reduceMotion) window.requestAnimationFrame(animate);
  }

  /* Restore visitor preferences. */
  var savedTheme = storageGet("takwa-portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") root.setAttribute("data-theme", savedTheme);
  applyLanguage(storageGet("takwa-portfolio-lang") || "fr");
  drawParticles();
})();

