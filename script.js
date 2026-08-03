/* ================= Mobile Navigation ================= */

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open") ?? false;

  toggle.setAttribute(
    "aria-expanded",
    String(open)
  );
});

document.querySelectorAll('.nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");

    toggle?.setAttribute(
      "aria-expanded",
      "false"
    );
  });
});


/* ================= Reveal Animation ================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold:0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


/* ================= Translations ================= */

const translations = {
  en: {
    name: "LI SHIYI",
    navAbout:"About",
    navSkills:"Skills",
    navPublications:"Publications",
    navWorkExperience:"Work Experience",
    languageButton:"Language",

    heroSubtitle:
      "Deep Learning · Sensor Fusion<br>" +
      "Indoor Localization · AI-Based Localization<br>" +
      "AI-Based Vehicle Dead Reckoning",

    smartphoneImu:"Smartphone IMU",

    aboutTitle:"About Me",

    educationTitle:"Education",
    educationSummary:
      "Hallym University, M.S. Student in Computer Engineering",

    languageTitle:"Language",
    languageSummary:
      "Chinese (Native) · Korean (TOPIK Level 4) · English",

    masterPeriod:
      "Mar. 2025 – Feb. 2027 (Expected)",

    masterDegree:
      "M.S. in Computer Engineering",

    masterDetails:
      "Hallym University<br>" +
      "Next Navigation Lab | Advisor: Prof. Beomju Shin",

    bachelorPeriod:
      "Mar. 2021 – Feb. 2025",

    bachelorDegree:
      "B.S. in Big Data",

    hallymUniversity:
      "Hallym University",

    skillsTitle:
      "Technical Skills",

    developmentTitle:
      "Development",

    deepLearningTitle:
      "Deep Learning",

    sensorFusionTitle:
      "Sensor Fusion",

    localizationTitle:
      "Localization",

    researchOutputTitle:
      "Research Output",

    workExperienceTitle:
      "Work Experience",

    positionPlaceholder:
      "Position",

    workDetailsPlaceholder:
      "Organization and work details"
  },


  zh: {
    name: "李诗怡",
    navAbout:"关于我",
    navSkills:"技术能力",
    navPublications:"研究成果",
    navWorkExperience:"工作经历",
    languageButton:"语言",

    heroSubtitle:
      "深度学习 · 传感器融合<br>" +
      "室内定位 · 基于人工智能的定位<br>" +
      "基于人工智能的车辆航位推算",

    smartphoneImu:
      "智能手机 IMU",

    aboutTitle:
      "关于我",

    educationTitle:
      "教育背景",

    educationSummary:
      "韩林大学，计算机工程硕士研究生",

    languageTitle:
      "语言能力",

    languageSummary:
      "中文（母语）· 韩语（TOPIK 4级）· 英语",

    masterPeriod:
      "2025年3月 – 2027年2月（预计）",

    masterDegree:
      "计算机工程硕士",

    masterDetails:
      "韩林大学<br>" +
      "Next Navigation Lab｜导师：申范柱教授",

    bachelorPeriod:
      "2021年3月 – 2025年2月",

    bachelorDegree:
      "大数据专业学士",

    hallymUniversity:
      "韩林大学",

    skillsTitle:
      "技术能力",

    developmentTitle:
      "开发技术",

    deepLearningTitle:
      "深度学习",

    sensorFusionTitle:
      "传感器融合",

    localizationTitle:
      "定位技术",

    researchOutputTitle:
      "研究成果",

    workExperienceTitle:
      "工作经历",

    positionPlaceholder:
      "职位",

    workDetailsPlaceholder:
      "机构与工作内容"
  },


  ko: {
    name: "LI SHIYI",
    navAbout:"소개",
    navSkills:"기술 역량",
    navPublications:"연구성과",
    navWorkExperience:"경력",
    languageButton:"언어",

    heroSubtitle:
      "딥러닝 · 센서 융합<br>" +
      "실내 측위 · AI 기반 측위<br>" +
      "AI 기반 차량 추측항법",

    smartphoneImu:
      "스마트폰 IMU",

    aboutTitle:
      "소개",

    educationTitle:
      "학력",

    educationSummary:
      "한림대학교 컴퓨터공학 석사과정",

    languageTitle:
      "언어 능력",

    languageSummary:
      "중국어(모국어) · 한국어(TOPIK 4급) · 영어",

    masterPeriod:
      "2025년 3월 – 2027년 2월(예정)",

    masterDegree:
      "컴퓨터공학 석사과정",

    masterDetails:
      "한림대학교<br>" +
      "Next Navigation Lab | 지도교수: 신범주 교수",

    bachelorPeriod:
      "2021년 3월 – 2025년 2월",

    bachelorDegree:
      "빅데이터 학사",

    hallymUniversity:
      "한림대학교",

    skillsTitle:
      "기술 역량",

    developmentTitle:
      "개발 기술",

    deepLearningTitle:
      "딥러닝",

    sensorFusionTitle:
      "센서 융합",

    localizationTitle:
      "측위 기술",

    researchOutputTitle:
      "연구성과",

    workExperienceTitle:
      "경력",

    positionPlaceholder:
      "직무",

    workDetailsPlaceholder:
      "기관 및 업무 내용"
  }
};


/* ================= Language Switching ================= */

const languageMenu =
  document.querySelector(".language-menu");

const languageToggle =
  document.querySelector(".language-toggle");

const languageOptions =
  document.querySelectorAll(
    ".language-dropdown button[data-lang]"
  );


function changeLanguage(language) {
  const dictionary = translations[language];

  if (!dictionary) {
    return;
  }

  /*
   * 普通文字：
   * data-i18n="aboutTitle"
   */
  document
    .querySelectorAll("[data-i18n]")
    .forEach((element) => {
      const key = element.dataset.i18n;

      if (
        Object.prototype.hasOwnProperty.call(
          dictionary,
          key
        )
      ) {
        element.textContent = dictionary[key];
      }
    });

  /*
   * 包含 <br> 的文字：
   * data-i18n-html="heroSubtitle"
   */
  document
    .querySelectorAll("[data-i18n-html]")
    .forEach((element) => {
      const key = element.dataset.i18nHtml;

      if (
        Object.prototype.hasOwnProperty.call(
          dictionary,
          key
        )
      ) {
        element.innerHTML = dictionary[key];
      }
    });

  /*
   * 修改网页语言属性
   */
  if (language === "zh") {
    document.documentElement.lang = "zh-CN";
  } else if (language === "ko") {
    document.documentElement.lang = "ko";
  } else {
    document.documentElement.lang = "en";
  }

  /*
   * 高亮当前语言
   */
  languageOptions.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.lang === language
    );
  });

  /*
   * 保存用户选择
   */
  localStorage.setItem(
    "preferredLanguage",
    language
  );
}


/* 打开或关闭语言菜单 */

languageToggle?.addEventListener(
  "click",
  (event) => {
    event.stopPropagation();

    const isOpen =
      languageMenu?.classList.toggle("open") ??
      false;

    languageToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  }
);


/* 点击具体语言 */

languageOptions.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedLanguage =
      button.dataset.lang;

    changeLanguage(selectedLanguage);

    languageMenu?.classList.remove("open");

    languageToggle?.setAttribute(
      "aria-expanded",
      "false"
    );
  });
});


/* 点击菜单外部时关闭 */

document.addEventListener(
  "click",
  (event) => {
    if (
      languageMenu &&
      !languageMenu.contains(event.target)
    ) {
      languageMenu.classList.remove("open");

      languageToggle?.setAttribute(
        "aria-expanded",
        "false"
      );
    }
  }
);


/* 按 Esc 关闭菜单 */

document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      languageMenu?.classList.remove("open");

      languageToggle?.setAttribute(
        "aria-expanded",
        "false"
      );
    }
  }
);


/* 读取之前选择的语言 */

const savedLanguage =
  localStorage.getItem("preferredLanguage") ||
  "en";

changeLanguage(savedLanguage);