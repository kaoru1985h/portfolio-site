const content = {
  en: {
    worksTitle: "Client Work",
    galleryTitle: "Gallery",
    commissionsTitle: "COMMISSIONS",
    motionDescriptionFirst: "Original stories brought to life with AI-powered visual tools.",
    motionDescriptionSecond: "Watch the full movie on YouTube.",
    whatTitle: "What I Make",
    howTitle: "How It Works",
    aboutTitle: "About KAORU",
    aboutBody:
      "Lowrider / KUSTOM Kulture × AI & Analog Art\n\nI create visuals inspired by Lowrider and KUSTOM Kulture, blending AI expression with an analog sensibility. Based in Japan, I’m always open to commission work, collaborations, and exhibition inquiries.\n\nWhile I live the lifestyle—cruising in my two classic Chevys—at heart, I’m just a dedicated, down-to-earth Japanese guy. When I'm not creating or driving, you'll probably find me out in nature keeping up with my health-nut routine.\n\nLet’s connect and create something dope together!",
    contactTitle: "Contact",
    contactCta: "DM ON INSTAGRAM",
    contactBody:
      "Tell me what you want to make. A rough idea is enough. DM me on Instagram for commissions, collaborations, or exhibition inquiries.",
    whatList: [
      "AI Film & Shop Promo Videos",
      "Custom AI Artwork",
      "Logo & Sticker Graphics",
      "Social Media Visuals",
      "Flyer & Event Artwork",
      "Paint Works"
    ],
    howList: ["Listen / Direction", "AI Exploration", "Refine / Design", "Deliver"]
  },
  jp: {
    worksTitle: "Client Work",
    galleryTitle: "Gallery",
    commissionsTitle: "COMMISSIONS",
    motionDescriptionFirst: "AIを活用したビジュアルツールで、オリジナルの物語を映像化。",
    motionDescriptionSecond: "フルムービーはYouTubeでご覧ください。",
    whatTitle: "制作できるもの",
    howTitle: "制作の流れ",
    aboutTitle: "About KAORU",
    aboutBody:
      "Lowrider / KUSTOM Kulture × AI & Analog Art\n\nローライダーやカスタムカルチャーからインスパイアされた世界観を、AIの技術とアナログな感性で表現しているクリエイターです。日本を拠点に、ビジュアル制作のご依頼やコラボ、展示の相談を随時受け付けています。\n\nライフワークとして2台のクラシックシボレーを所有する一方で、中身はかなり真面目な日本人。休日は自然に癒やされに行く、ちょっとした健康オタクでもあります。面白いコト、一緒にやりましょう！",
    contactTitle: "Contact",
    contactCta: "Instagram DMで相談する",
    contactBody:
      "作りたいものがざっくりしていても大丈夫です。制作依頼、コラボ、展示のお話など、Instagram DMから気軽に相談してください。",
    whatList: [
      "AI動画・お店のPR動画",
      "AIビジュアル制作",
      "ロゴ・ステッカーグラフィック",
      "SNSビジュアル",
      "フライヤー・イベントアート",
      "カスタムペイント"
    ],
    howList: ["相談 / 方向性づくり", "AIでのビジュアル探索", "調整 / デザイン化", "納品"]
  }
};

const featuredWorks = [
  {
    title: "Nicaragua Journey",
    category: "AI Visuals",
    description: "A comic-style piece portraying the owner's roots through Nicaragua, San Francisco's Mission District, and a classic Chevrolet.",
    descriptionJp: "ニカラグア、サンフランシスコのミッション地区、そしてクラシックシボレー。オーナー様のルーツをコミック風に。",
    image: "featured-07-nicaragua-journey"
  },
  {
    title: "La Confluencia",
    category: "AI Visuals",
    description: "A monochrome roots artwork bringing together Nicaragua, San Francisco's Mission District, and a classic Chevrolet.",
    descriptionJp: "ニカラグア、サンフランシスコのミッション地区、そしてクラシックシボレーをひとつに描いた、モノクロームのルーツアート。",
    image: "featured-08-la-confluencia"
  },
  {
    title: "California Legacy",
    category: "AI Visuals",
    description: "A client story told through Sacramento landmarks, California symbols, and a 1964 Chevrolet Impala.",
    descriptionJp: "サクラメントの名所、カリフォルニアの象徴、1964年式シボレー・インパラで描く、クライアント様の物語。",
    image: "featured-09-california-legacy"
  },
  {
    title: "LODI 64",
    category: "Logo & Graphics",
    description: "A panoramic artwork portraying the owner's story through his Impala, life, and identity.",
    descriptionJp: "オーナーのインパラ、人生、アイデンティティにまつわる物語を描いたパノラマ作品。",
    image: "featured-05-relentless-cc"
  },
  {
    title: "Anderson Autoworks",
    category: "AI Visuals",
    description: "A custom graphic featuring the client's shop concept, a 1957 Chevrolet, and a female character.",
    descriptionJp: "クライアント様のショップイメージと1957年のシボレー、女性のキャラクターを使って描いたカスタムグラフィック。",
    image: "featured-06-anderson-autoworks"
  },
  {
    title: "Emenity",
    category: "Logo & Graphics",
    description: "A special poster capturing memories of the owner's car and car shows.",
    descriptionJp: "愛車とカーショーの記憶を、ポスターという特別な一枚へ。",
    image: "gallery-11-emenity"
  }
];

// To add a clip: put <file>.mp4 and <file>-poster.webp in assets/web/videos, then add an entry here.
const motionWorks = [
  {
    title: "Mini Truck Build",
    file: "motion-mini-truck-build",
    description: "From bare frame to finished truck, told as a 3D-scan build.",
    descriptionJp: "骨組みから完成まで。3Dスキャン風に組み上がるミニトラック。"
  },
  {
    title: "Sunset Session",
    file: "motion-sunset-session",
    description: "An animated short about a girl, her board, and the last light of the day.",
    descriptionJp: "少女とスケートボード、一日の最後の光を描いたショートアニメ。"
  },
  {
    title: "Night Delivery",
    file: "motion-night-delivery",
    description: "A classic wagon, a city at night, and a small dog on a job.",
    descriptionJp: "夜の街、クラシックなワゴン、そして小さな犬の大仕事。"
  }
];

const galleryWorks = [
  {
    title: "Pacific Sparks",
    category: "AI Visuals",
    image: "featured-01-lowrider-sunset"
  },
  {
    title: "Komahebi",
    category: "Logo & Graphics",
    image: "featured-02-komahebi"
  },
  {
    title: "Whittier Dream",
    category: "AI Visuals",
    image: "featured-03-whittier"
  },
  {
    title: "Oldies But Goodies",
    category: "AI Visuals",
    image: "featured-04-oldies"
  },
  {
    title: "Relentless Japan",
    category: "Logo & Graphics",
    image: "gallery-01-relentless-japan"
  },
  {
    title: "Keep On Cruisin",
    category: "Social Visuals",
    image: "gallery-02-keep-cruisin"
  },
  {
    title: "Street Study 01",
    category: "AI Visuals",
    image: "gallery-03"
  },
  {
    title: "Poster Study",
    category: "AI Visuals",
    image: "gallery-06"
  },
  {
    title: "Night Culture",
    category: "AI Visuals",
    image: "gallery-07"
  },
  {
    title: "Pinup Blue",
    category: "AI Visuals",
    image: "gallery-09-pinup-blue"
  },
  {
    title: "Sacramento Mark",
    category: "Logo & Graphics",
    image: "gallery-10-sacramento"
  },
  {
    title: "Sky Is The Limit",
    category: "Logo & Graphics",
    image: "gallery-14-sky-limit"
  },
  {
    title: "Mi Familia Sticker",
    category: "Logo & Graphics",
    image: "gallery-15-mi-familia-sticker"
  },
  {
    title: "Kawasaki Paint Set",
    category: "Paint Works",
    image: "analog-06-kawasaki"
  },
  {
    title: "Metalflake Skate Deck",
    category: "Paint Works",
    image: "analog-07-skate-deck"
  },
  {
    title: "Green Panel Lettering",
    category: "Paint Works",
    image: "analog-08-green-panel"
  },
  {
    title: "Lowrider Bike Setup",
    category: "Paint Works",
    image: "analog-09-bike-impala"
  },
  {
    title: "Blue Fire Paint",
    category: "Paint Works",
    image: "analog-10-blue-fire"
  },
  {
    title: "Impala Paint Work",
    category: "Paint Works",
    image: "analog-11-impala-paint"
  },
  {
    title: "Painted Decks",
    category: "Paint Works",
    image: "analog-12-painted-decks"
  },
  {
    title: "Blue Custom Paint",
    category: "Paint Works",
    image: "analog-13-blue-custom-paint"
  }
];

const heroVideos = [
  "assets/web/videos/hero-01.mp4",
  "assets/web/videos/hero-03.mp4",
  "assets/web/videos/hero-04.mp4",
  "assets/web/videos/hero-05.mp4",
  "assets/web/videos/hero-07.mp4"
];

const workGroups = {
  featured: featuredWorks,
  gallery: galleryWorks
};

// Originals stay in assets/works; the page serves the lighter copies in assets/web/works.
function getWorkImage(work, size) {
  return `assets/web/works/${work.image}-${size}.webp`;
}

const mobileFeaturedLimit = featuredWorks.length;
const mobileQuery = window.matchMedia("(max-width: 620px)");
let selectedLanguage = "en";
let activeWorkGroups = { ...workGroups };

function getWorkDescription(work) {
  return selectedLanguage === "jp" && work.descriptionJp
    ? work.descriptionJp
    : work.description;
}

const workSections = [
  {
    selector: "#featuredWorks",
    group: "featured",
    renderBody: (work) => `
      <div class="work-body">
        <span class="work-category">${work.category}</span>
        <h3>${work.title}</h3>
        <p>${getWorkDescription(work)}</p>
      </div>
    `,
    itemClass: "work-card",
    visualClass: "work-visual"
  },
  {
    selector: "#galleryGrid",
    group: "gallery",
    renderBody: (work) => `
      <div class="gallery-body">
        <strong>${work.title}</strong>
        <span>${work.category}</span>
      </div>
    `,
    itemClass: "gallery-item",
    visualClass: "gallery-visual"
  }
];

function renderWorkSections() {
  activeWorkGroups = getActiveWorkGroups();

  workSections.forEach((section) => {
    const root = document.querySelector(section.selector);

    if (!root) {
      return;
    }

    root.innerHTML = activeWorkGroups[section.group]
      .map((work, index) => renderWorkCard(work, index, section))
      .join("");
  });
}

function renderMotionWorks() {
  const root = document.querySelector("#motionGrid");

  if (!root) {
    return;
  }

  // Nothing but the poster loads until the visitor presses play.
  root.innerHTML = motionWorks
    .map(
      (work, index) => `
        <article class="work-card motion-card">
          <video controls playsinline preload="none" poster="assets/web/videos/${work.file}-poster.webp" src="assets/web/videos/${work.file}.mp4" aria-label="${work.title}"></video>
          <div class="work-body">
            <span class="work-category" data-motion-label></span>
            <h3>${work.title}</h3>
            <p data-motion-index="${index}"></p>
          </div>
        </article>
      `
    )
    .join("");

  const videos = Array.from(root.querySelectorAll("video"));

  videos.forEach((video) => {
    video.addEventListener("play", () => {
      videos.filter((other) => other !== video).forEach((other) => other.pause());
    });
  });
}

// Only the text changes with the language, so a playing clip is not interrupted.
function updateMotionDescriptions() {
  document.querySelectorAll("[data-motion-label]").forEach((element) => {
    element.textContent = selectedLanguage === "jp" ? "自主制作" : "Personal work";
  });

  document.querySelectorAll("[data-motion-index]").forEach((element) => {
    element.textContent = getWorkDescription(motionWorks[Number(element.dataset.motionIndex)]);
  });
}

function getActiveWorkGroups() {
  if (!mobileQuery.matches) {
    return workGroups;
  }

  return {
    featured: featuredWorks.slice(0, mobileFeaturedLimit),
    gallery: featuredWorks.slice(mobileFeaturedLimit).concat(galleryWorks)
  };
}

function renderWorkCard(work, index, section) {
  return `
    <article class="${section.itemClass}">
      <button class="${section.visualClass} lightbox-trigger" type="button" data-lightbox-group="${section.group}" data-lightbox-index="${index}" aria-label="View ${work.title}">
        <img src="${getWorkImage(work, "sm")}" alt="${work.title}" loading="lazy" decoding="async">
      </button>
      ${section.renderBody(work)}
    </article>
  `;
}

function setupLightbox() {
  const lightbox = document.querySelector("#artLightbox");
  const image = lightbox.querySelector(".lightbox-image");
  const title = lightbox.querySelector(".lightbox-caption strong");
  const category = lightbox.querySelector(".lightbox-caption span");
  const closeButton = lightbox.querySelector(".lightbox-close");

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".lightbox-trigger");
    const closeTarget = event.target.closest("[data-lightbox-close]");

    if (trigger) {
      const group = activeWorkGroups[trigger.dataset.lightboxGroup] || [];
      const work = group[Number(trigger.dataset.lightboxIndex)];
      openLightbox(work);
      return;
    }

    if (closeTarget) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  function openLightbox(work) {
    if (!work) {
      return;
    }

    image.src = getWorkImage(work, "lg");
    image.alt = work.title;
    title.textContent = work.title;
    category.textContent = work.category;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }
}

function setupHeroVideoLoop() {
  const players = Array.from(document.querySelectorAll(".hero-loop"));

  if (players.length < 2 || heroVideos.length === 0) {
    return;
  }

  let activeIndex = 0;
  let queuedVideoIndex = 0;
  let failedInARow = 0;

  players.forEach((player) => {
    player.muted = true;
    player.playsInline = true;
    player.addEventListener("ended", playNextHeroVideo);
    player.addEventListener("error", handleHeroVideoError);
    player.addEventListener("playing", queueNextHeroVideo);
  });

  setHeroVideo(players[0], heroVideos[0]);
  players[0].classList.add("is-active");
  players[0].play().catch(() => {});

  // Fetch the next clip only once the current one is playing.
  function queueNextHeroVideo(event) {
    if (event.target !== players[activeIndex]) {
      return;
    }

    failedInARow = 0;

    const idle = players[1 - activeIndex];
    const nextVideo = heroVideos[(queuedVideoIndex + 1) % heroVideos.length];

    if (idle.getAttribute("src") !== nextVideo) {
      setHeroVideo(idle, nextVideo);
    }
  }

  function playNextHeroVideo() {
    const current = players[activeIndex];
    const next = players[1 - activeIndex];

    queuedVideoIndex = (queuedVideoIndex + 1) % heroVideos.length;

    if (next.getAttribute("src") !== heroVideos[queuedVideoIndex] || next.error) {
      setHeroVideo(next, heroVideos[queuedVideoIndex]);
    }

    activeIndex = 1 - activeIndex;
    next.play().catch(() => {});
    next.classList.add("is-active");
    current.classList.remove("is-active");
  }

  function handleHeroVideoError(event) {
    // A clip that fails while queued is retried when its turn comes.
    if (event.target !== players[activeIndex]) {
      return;
    }

    failedInARow += 1;

    if (failedInARow < heroVideos.length) {
      playNextHeroVideo();
    }
  }

  function setHeroVideo(player, videoPath) {
    player.src = videoPath;
    updateHeroVideoMotion(player, videoPath);
  }

  function updateHeroVideoMotion(player, videoPath) {
    player.classList.toggle("is-diagonal-pan", videoPath.includes("hero-07"));
  }
}

function setupMotionWorkPreview() {
  const preview = document.querySelector(".motion-work-video");

  if (!preview) {
    return;
  }

  preview.muted = true;
  preview.playsInline = true;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches) {
    preview.pause();
    preview.removeAttribute("autoplay");
    return;
  }

  const updatePlayback = (isVisible) => {
    if (isVisible && !document.hidden) {
      preview.play().catch(() => {});
      return;
    }

    preview.pause();
  };

  if ("IntersectionObserver" in window) {
    let isPreviewVisible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isPreviewVisible = entry.isIntersecting;
        updatePlayback(isPreviewVisible);
      },
      { threshold: 0.35 }
    );

    observer.observe(preview);

    document.addEventListener("visibilitychange", () => {
      updatePlayback(isPreviewVisible);
    });
    return;
  }

  preview.play().catch(() => {});
}

function setLanguage(lang) {
  const selectedLang = content[lang] ? lang : "en";
  const copy = content[selectedLang];
  selectedLanguage = selectedLang;
  document.documentElement.lang = selectedLang === "jp" ? "ja" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });

  setListContent("#whatList", copy.whatList);
  setListContent("#howList", copy.howList);
  renderWorkSections();
  updateMotionDescriptions();

  document.querySelectorAll(".lang-button").forEach((button) => {
    const isActive = button.dataset.lang === selectedLang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setListContent(selector, items) {
  const root = document.querySelector(selector);

  if (!root) {
    return;
  }

  root.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function setupLanguageSwitcher() {
  document.querySelectorAll(".lang-button").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
}

function setupResponsiveWorkSections() {
  const rerender = () => renderWorkSections();

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", rerender);
    return;
  }

  mobileQuery.addListener(rerender);
}

function init() {
  renderWorkSections();
  setupResponsiveWorkSections();
  setupLightbox();
  setupHeroVideoLoop();
  setupMotionWorkPreview();
  renderMotionWorks();
  setupLanguageSwitcher();
  setLanguage("en");
}

init();
