const productBoxes = document.querySelectorAll("#feature .product-box");
const resultsBox = document.querySelector(".result-box");
const inputBox = document.getElementById("input-box");
const searchBtn = document.getElementById("search-btn") || document.getElementById("seacrh-btn");
const resetBtn = document.getElementById("reset-btn");
const themeToggleBtn = document.getElementById("theme-toggle");

const availableKeywords = [
  "Illustration",
  "Design",
  "Product",
  "Product Design",
  "Brand Advertisement",
  "Campaign Advertisement",
  "Advertisement",
  "Animation",
  "Vtuber Model",
  "Vtuber",
  "Model",
  "Video",
  "Editing",
  "Video Editing"
];

const STATUS_OPTIONS = ["Completed", "Pending", "Cancelled"];
const DEFAULT_IMAGE = "suzu1.PNG";

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn("Storage full or blocked:", err);
    return false;
  }
}

function getStoredProducts() {
  try {
    return JSON.parse(localStorage.getItem("digitalProductsStore") || "{}");
  } catch {
    return {};
  }
}

function getDeletedIds() {
  try {
    return JSON.parse(localStorage.getItem("deletedProductIds") || "[]");
  } catch {
    return [];
  }
}

/* Theme Toggle Logic */
function applySavedTheme() {
  const savedTheme = localStorage.getItem("siteTheme") || "light";
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark-mode", isDark);

  if (themeToggleBtn) {
    const lightOpt = themeToggleBtn.querySelector(".light-opt");
    const darkOpt = themeToggleBtn.querySelector(".dark-opt");
    if (lightOpt && darkOpt) {
      lightOpt.classList.toggle("active", !isDark);
      darkOpt.classList.toggle("active", isDark);
    }
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("dark-mode");
    localStorage.setItem("siteTheme", nextDark ? "dark" : "light");
    applySavedTheme();
  });
}

applySavedTheme();

/* Map category label -> data-category slug & badge class */
function normalizeCategoryMeta(categoryText) {
  const raw = String(categoryText || "Illustration").trim();
  const lower = raw.toLowerCase();

  if (lower.includes("product")) {
    return { slug: "product", badgeClass: "badge-product", label: raw };
  }
  if (lower.includes("anim")) {
    return { slug: "animation", badgeClass: "badge-animation", label: raw };
  }
  if (lower.includes("video")) {
    return { slug: "video", badgeClass: "badge-video", label: raw };
  }
  if (lower.includes("brand") || lower.includes("campaign") || lower.includes("advert")) {
    return { slug: "brand", badgeClass: "badge-brand", label: raw };
  }
  if (lower.includes("vtuber")) {
    return { slug: "vtuber", badgeClass: "badge-vtuber", label: raw };
  }
  return { slug: "illustration", badgeClass: "badge-illustration", label: raw };
}

function getSlideInitialData(slide, cardId) {
  const badgeText = slide.querySelector('[class^="badge-"]')?.textContent.trim() || "Illustration";
  const meta = normalizeCategoryMeta(badgeText);

  return {
    id: cardId,
    isNew: false,
    category: meta.label,
    type: meta.label,
    title: slide.querySelector(".card-title")?.textContent.trim() || "Couples Taking Pictures",
    customerName: slide.querySelector(".card-username")?.textContent.trim() || "Suzu",
    name: slide.querySelector(".card-username")?.textContent.trim() || "Suzu",
    startDate: "2025-09-24",
    status: "Completed",
    endDate: "2025-09-28",
    pic: "Syahira",
    sellingPrice: "RM 2,800",
    image: slide.querySelector(".card-image")?.getAttribute("src") || DEFAULT_IMAGE
  };
}

function openProductDetail(cardId, isAddNew = false, initialProductData = null) {
  const storedProducts = getStoredProducts();

  if (initialProductData) {
    storedProducts[cardId] = initialProductData;
    safeSetStorage("digitalProductsStore", storedProducts);
  }

  localStorage.setItem("selectedProductId", cardId);
  localStorage.setItem("isNewProductMode", isAddNew ? "true" : "false");

  if (isAddNew) {
    window.location.href = `detail.html?mode=add&id=${encodeURIComponent(cardId)}`;
  } else {
    window.location.href = `detail.html?id=${encodeURIComponent(cardId)}`;
  }
}

/* Build a DOM card element for custom/new products saved from detail.html */
function createProductCardElement(product) {
  const catText = product.category || product.type || "Illustration";
  const meta = normalizeCategoryMeta(catText);
  const customer = product.customerName || product.name || "Customer";
  const title = product.title || "Untitled Product";
  const imgSrc = product.image && String(product.image).trim() !== "" ? product.image : DEFAULT_IMAGE;

  const li = document.createElement("li");
  li.className = "card-item swiper-slide custom-product-slide";
  li.dataset.cardId = product.id;
  li.dataset.category = meta.slug;

  const a = document.createElement("a");
  a.href = `detail.html?id=${encodeURIComponent(product.id)}`;
  a.className = "card-link";

  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = title;
  img.className = "card-image";

  const badge = document.createElement("p");
  badge.className = meta.badgeClass;
  badge.textContent = meta.label;

  const userP = document.createElement("p");
  userP.className = "card-username";
  userP.textContent = customer;

  const titleH2 = document.createElement("h2");
  titleH2.className = "card-title";
  titleH2.textContent = title;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "card-button fa-solid fa-circle-arrow-right";
  btn.setAttribute("aria-label", "View product");

  a.append(img, badge, userP, titleH2, btn);
  li.appendChild(a);

  a.addEventListener("click", (e) => {
    e.preventDefault();
    openProductDetail(product.id, false);
  });

  return li;
}

/* Wire up the "Add Products" card in the first slider */
const addProductLink = document.querySelector(".add-product-card");
if (addProductLink) {
  addProductLink.addEventListener("click", (e) => {
    e.preventDefault();
    const newId = `custom-${Date.now()}`;
    const newDraft = {
      id: newId,
      isNew: true,
      category: "Illustration",
      title: "",
      customerName: "",
      startDate: "",
      status: "Pending",
      endDate: "",
      pic: "Syahira",
      sellingPrice: "",
      image: ""
    };
    openProductDetail(newId, true, newDraft);
  });
}

/* Initialize Sliders & Attach Product Detail Navigation Data */
const sliders = Array.from(document.querySelectorAll(".container")).map((container, sliderIdx) => {
  const wrapper = container.querySelector(".swiper");
  const listEl = wrapper ? wrapper.querySelector(".swiper-wrapper") : null;
  const rawSlides = listEl ? Array.from(listEl.querySelectorAll(".card-item")) : [];

  const addSlide = rawSlides.find((s) => s.classList.contains("add-product-slide")) || null;
  const productSlides = rawSlides.filter((s) => !s.classList.contains("add-product-slide"));

  productSlides.forEach((slide, slideIdx) => {
    slide.classList.add("swiper-slide");
    const cardId = `card-${sliderIdx}-${slideIdx}`;
    slide.dataset.cardId = cardId;

    const link = slide.querySelector(".card-link");
    if (link) {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        const storedProducts = getStoredProducts();
        const domDefaults = getSlideInitialData(slide, cardId);
        const existing = storedProducts[cardId] || {};
        const { planBudget, actualBudget, ...cleanedExisting } = existing;

        const productData = {
          ...domDefaults,
          ...cleanedExisting,
          id: cardId
        };

        openProductDetail(cardId, false, productData);
      });
    }
  });

  return {
    sliderIdx,
    container,
    wrapper,
    listEl,
    paginationEl: wrapper ? wrapper.querySelector(".swiper-pagination") : null,
    nextEl: container.querySelector(".swiper-button-next"),
    prevEl: container.querySelector(".swiper-button-prev"),
    instance: null,
    addSlide,
    baseSlides: productSlides,
    allSlides: [...productSlides]
  };
});

/* Sync edits, deletions, and newly added products from detail.html */
function syncCardsFromStorage() {
  const storedProducts = getStoredProducts();
  const deletedIds = getDeletedIds();

  sliders.forEach((slider) => {
    // Filter out deleted base cards and update edited base cards
    const keptBaseSlides = slider.baseSlides.filter((slide) => {
      const id = slide.dataset.cardId;
      if (deletedIds.includes(id)) return false;

      if (storedProducts[id]) {
        const data = storedProducts[id];
        const imgEl = slide.querySelector(".card-image");
        const badgeEl = slide.querySelector('[class^="badge-"]');
        const userEl = slide.querySelector(".card-username");
        const titleEl = slide.querySelector(".card-title");

        const catVal = data.category || data.type;
        if (catVal) {
          const meta = normalizeCategoryMeta(catVal);
          slide.dataset.category = meta.slug;
          if (badgeEl) {
            badgeEl.className = meta.badgeClass;
            badgeEl.textContent = meta.label;
          }
        }

        if (imgEl && data.image && String(data.image).trim() !== "") {
          imgEl.src = data.image;
        }
        const customerVal = data.customerName || data.name;
        if (userEl && customerVal) userEl.textContent = customerVal;
        if (titleEl && data.title) titleEl.textContent = data.title;
      }
      return true;
    });

    // Append newly created custom products (saved with isNew === false) into slider 0
    const customSlides = [];
    if (slider.sliderIdx === 0) {
      Object.values(storedProducts).forEach((item) => {
        if (!item || !item.id || !String(item.id).startsWith("custom-")) return;
        if (deletedIds.includes(item.id)) return;
        if (item.isNew) return; // Still an unsaved draft
        customSlides.push(createProductCardElement(item));
      });
    }

    slider.allSlides = [...keptBaseSlides, ...customSlides];
  });
}

syncCardsFromStorage();

let activeCategory = null;

function getSwiperConfig(slideCount, slider) {
  return {
    loop: slideCount > 3,
    spaceBetween: 30,
    observer: true,
    observeParents: true,
    pagination: {
      el: slider.paginationEl,
      clickable: true,
      dynamicBullets: true
    },
    navigation: {
      nextEl: slider.nextEl,
      prevEl: slider.prevEl
    },
    breakpoints: {
      0: { slidesPerView: 2, spaceBetween: 12 },
      768: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 30 }
    }
  };
}

function mountSlider(slider, matchingSlides, includeAddCard = false) {
  if (!slider.listEl || !slider.wrapper) return;

  if (slider.instance && typeof slider.instance.destroy === "function") {
    slider.instance.destroy(false, false);
  }

  slider.listEl.classList.add("swiper-wrapper");
  slider.listEl.style.transform = "";
  slider.listEl.innerHTML = "";

  const slidesToRender = [];
  if (includeAddCard && slider.addSlide) {
    slider.addSlide.removeAttribute("style");
    slider.addSlide.classList.add("swiper-slide");
    slidesToRender.push(slider.addSlide);
  }

  matchingSlides.forEach((slide) => {
    slide.removeAttribute("style");
    slide.classList.add("swiper-slide");
    slidesToRender.push(slide);
  });

  slidesToRender.forEach((slide) => slider.listEl.appendChild(slide));

  slider.instance = new Swiper(slider.wrapper, getSwiperConfig(slidesToRender.length, slider));
  slider.instance.update();
}

function applyFilterToAllSliders(predicateFn) {
  if (!predicateFn) {
    sliders.forEach((slider, idx) => {
      if (slider.container) {
        slider.container.style.display = "";
      }
      mountSlider(slider, slider.allSlides, idx === 0);
    });
    return;
  }

  const allMatchingSlides = sliders.flatMap((slider) =>
    slider.allSlides.filter((slide) => Boolean(predicateFn(slide)))
  );

  sliders.forEach((slider, index) => {
    if (index === 0) {
      if (slider.container) {
        slider.container.style.display = "";
      }
      mountSlider(slider, allMatchingSlides, false);
    } else {
      mountSlider(slider, [], false);
      if (slider.container) {
        slider.container.style.display = "none";
      }
    }
  });
}

function hideSuggestions() {
  resultsBox.innerHTML = "";
  resultsBox.style.display = "none";
}

function clearCategoryState() {
  activeCategory = null;
  productBoxes.forEach((box) => box.classList.remove("active"));
}

function slideMatchesQuery(slide, query) {
  const category = (slide.dataset.category || "").toLowerCase();
  const badgeText = (slide.querySelector('[class^="badge-"]')?.textContent || "").toLowerCase();
  const titleText = (slide.querySelector(".card-title")?.textContent || "").toLowerCase();
  const usernameText = (slide.querySelector(".card-username")?.textContent || "").toLowerCase();

  return (
    category.includes(query) ||
    badgeText.includes(query) ||
    titleText.includes(query) ||
    usernameText.includes(query)
  );
}

function runSearch(closeDropdown = false) {
  const query = inputBox.value.trim().toLowerCase();
  clearCategoryState();

  if (closeDropdown) {
    hideSuggestions();
  }

  applyFilterToAllSliders(query ? (slide) => slideMatchesQuery(slide, query) : null);
}

function filterProducts(category) {
  activeCategory = activeCategory === category ? null : category;
  productBoxes.forEach((box) => {
    box.classList.toggle("active", box.dataset.category === activeCategory);
  });

  applyFilterToAllSliders(
    activeCategory ? (slide) => slide.dataset.category === activeCategory : null
  );
}

function renderSuggestions(matches) {
  if (matches.length === 0) {
    hideSuggestions();
    return;
  }
  const items = matches.map((keyword) => `<li onclick="selectInput(this)">${keyword}</li>`);
  resultsBox.innerHTML = `<ul>${items.join("")}</ul>`;
  resultsBox.style.display = "block";
}

function selectInput(listItem) {
  inputBox.value = listItem.textContent;
  runSearch(true);
}

function resetAll() {
  inputBox.value = "";
  hideSuggestions();
  clearCategoryState();
  applyFilterToAllSliders(null);
}

productBoxes.forEach((box) => {
  box.addEventListener("click", () => filterProducts(box.dataset.category));
});

if (searchBtn) {
  searchBtn.addEventListener("click", () => runSearch(true));
}

if (inputBox) {
  inputBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runSearch(true);
    }
  });

  inputBox.addEventListener("input", () => {
    const rawQuery = inputBox.value.trim();
    const lowerQuery = rawQuery.toLowerCase();

    const matches = rawQuery
      ? availableKeywords.filter((keyword) => keyword.toLowerCase().includes(lowerQuery))
      : [];
    renderSuggestions(matches);
    runSearch(false);
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", resetAll);
}

applyFilterToAllSliders(null);