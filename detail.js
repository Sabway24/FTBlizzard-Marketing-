const detailCard = document.getElementById("detail-card");
const imagePreviewBox = document.getElementById("image-preview-box");
const detailImage = document.getElementById("detail-image");
const imageUpload = document.getElementById("image-upload");
const imageActionIcon = document.getElementById("image-action-icon");
const imageActionText = document.getElementById("image-action-text");
const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn");
const validationError = document.getElementById("validation-error");
const valueEls = document.querySelectorAll(".info-value");

const CATEGORY_OPTIONS = [
  "Illustration",
  "Product Design",
  "Animation",
  "Video Editing",
  "Brand/Campaign Advertisement",
  "VTuber Model"
];
const PIC_OPTIONS = ["Syahira", "Umar", "Amir", "Hanna", "Zulaikha"];
const STATUS_OPTIONS = ["Completed", "Pending", "Cancelled"];

/* Apply saved theme from homepage */
if (localStorage.getItem("siteTheme") === "dark") {
  document.body.classList.add("dark-mode");
}

/* Map category -> persistent border key */
function getCategoryBorderKey(categoryValue) {
  const val = String(categoryValue || "").toLowerCase();
  if (val.includes("product")) return "product";
  if (val.includes("anim")) return "animation";
  if (val.includes("video")) return "video";
  if (val.includes("brand") || val.includes("campaign") || val.includes("advert")) return "brand";
  if (val.includes("vtuber")) return "vtuber";
  return "illustration";
}

function applyCategoryBorder(categoryValue) {
  if (!detailCard) return;
  detailCard.setAttribute("data-category-border", getCategoryBorderKey(categoryValue));
}

/* Resolve selected card ID & add mode from URL or localStorage */
const params = new URLSearchParams(window.location.search);
const isAddMode = params.get("mode") === "add";
const productId = isAddMode
  ? `custom-${Date.now()}`
  : params.get("id") || localStorage.getItem("selectedProductId") || "card-0-0";

let storedProducts = {};
try {
  storedProducts = JSON.parse(localStorage.getItem("digitalProductsStore") || "{}");
} catch {
  storedProducts = {};
}

const savedEntry = !isAddMode ? storedProducts[productId] || {} : {};

const defaultProduct = isAddMode
  ? {
      id: productId,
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
    }
  : {
      id: productId,
      isNew: false,
      category: "Illustration",
      title: "Couples Taking Pictures",
      customerName: "Suzu",
      startDate: "2025-09-24",
      status: "Completed",
      endDate: "2025-09-28",
      pic: "Syahira",
      sellingPrice: "RM 2,800",
      image: "suzu1.PNG"
    };

let currentProduct = {
  ...defaultProduct,
  ...savedEntry,
  id: productId
};

/* Normalize legacy DD.M.YYYY or DD.MM.YYYY dates to YYYY-MM-DD for <input type="date"> */
function normalizeDateValue(rawDate) {
  if (!rawDate) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) return rawDate;
  const parts = String(rawDate).split(".");
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }
  return rawDate;
}

function syncImageUI() {
  const hasImage = Boolean(currentProduct.image && String(currentProduct.image).trim() !== "");

  if (imagePreviewBox && detailImage) {
    if (hasImage) {
      detailImage.src = currentProduct.image;
      imagePreviewBox.classList.add("has-image");
    } else {
      detailImage.removeAttribute("src");
      imagePreviewBox.classList.remove("has-image");
    }
  }

  if (imageActionText) {
    imageActionText.textContent = hasImage && !currentProduct.isNew ? "Change image" : "Add image";
  }

  if (imageActionIcon) {
    imageActionIcon.className = hasImage && !currentProduct.isNew
      ? "fa-solid fa-rotate"
      : "fa-solid fa-plus";
  }
}

function setError(msg) {
  if (validationError) {
    validationError.textContent = msg || "";
  }
}

function renderProductDetails() {
  applyCategoryBorder(currentProduct.category);
  syncImageUI();

  valueEls.forEach((el) => {
    const field = el.dataset.field;
    if (!field) return;
    const val = currentProduct[field];
    el.textContent = val !== undefined && val !== null ? String(val) : "";
  });
}

function saveProductToStorage() {
  try {
    storedProducts = JSON.parse(localStorage.getItem("digitalProductsStore") || "{}");
  } catch {
    storedProducts = {};
  }

  storedProducts[productId] = currentProduct;

  try {
    localStorage.setItem("digitalProductsStore", JSON.stringify(storedProducts));

    const deletedIds = JSON.parse(localStorage.getItem("deletedProductIds") || "[]");
    const filteredDeleted = deletedIds.filter((id) => id !== productId);
    localStorage.setItem("deletedProductIds", JSON.stringify(filteredDeleted));
    return true;
  } catch (err) {
    console.warn("Failed to save to localStorage:", err);
    if (typeof currentProduct.image === "string" && currentProduct.image.startsWith("data:")) {
      const fallback = { ...currentProduct, image: "" };
      currentProduct = fallback;
      storedProducts[productId] = fallback;
      try {
        localStorage.setItem("digitalProductsStore", JSON.stringify(storedProducts));
      } catch (_) {}
      setError("Image file is too large for browser storage. Other fields were saved.");
    } else {
      setError("Browser storage is full. Please delete some saved products first.");
    }
    return false;
  }
}

/* Optional Image Upload Handler */
if (imageUpload) {
  imageUpload.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      currentProduct.image = event.target.result;
      syncImageUI();
      if (!isAddMode) {
        saveProductToStorage();
      }
    };
    reader.readAsDataURL(file);
  });
}

/* Validate mandatory fields based on status */
function validateFormValues(data) {
  const category = String(data.category || "").trim();
  const title = String(data.title || "").trim();
  const customerName = String(data.customerName || "").trim();
  const startDate = String(data.startDate || "").trim();
  const status = String(data.status || "").trim();
  const endDate = String(data.endDate || "").trim();
  const pic = String(data.pic || "").trim();
  const sellingPrice = String(data.sellingPrice || "").trim();

  if (!category) return "Product Category is required.";
  if (!title) return "Product Title is required.";
  if (!customerName) return "Customer Name is required.";
  if (!startDate) return "Start Date is required.";
  if (!status) return "Status is required.";
  if (!pic) return "PIC is required.";

  const isPendingOrCancelled =
    status.toLowerCase() === "pending" || status.toLowerCase() === "cancelled";

  if (!isPendingOrCancelled) {
    if (!endDate) return "End Date is required when Status is Completed.";
    if (!sellingPrice) return "Total Selling Price (RM) is required when Status is Completed.";
  }

  return "";
}

function buildSelectHtml(field, optionsList, currentVal) {
  const optionsHtml = optionsList
    .map((opt) => {
      const selected = opt.toLowerCase() === String(currentVal).toLowerCase() ? " selected" : "";
      return `<option value="${opt.replace(/"/g, "&quot;")}"${selected}>${opt}</option>`;
    })
    .join("");
  return `<select class="info-input" data-input-field="${field}">${optionsHtml}</select>`;
}

let isEditing = false;

function enterEditMode() {
  isEditing = true;
  setError("");
  if (editBtn) {
    editBtn.textContent = "Save";
    editBtn.classList.add("saving");
  }

  valueEls.forEach((el) => {
    const field = el.dataset.field;
    const currentVal = currentProduct[field] ?? "";

    if (field === "category") {
      applyCategoryBorder(currentVal);
      const opts = (el.dataset.options || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      el.innerHTML = buildSelectHtml("category", opts.length ? opts : CATEGORY_OPTIONS, currentVal);
      const selectEl = el.querySelector("select");
      if (selectEl) {
        selectEl.addEventListener("change", () => applyCategoryBorder(selectEl.value));
      }
      return;
    }

    if (field === "pic") {
      const opts = (el.dataset.options || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      el.innerHTML = buildSelectHtml("pic", opts.length ? opts : PIC_OPTIONS, currentVal);
      return;
    }

    if (field === "status") {
      const opts = (el.dataset.options || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      el.innerHTML = buildSelectHtml("status", opts.length ? opts : STATUS_OPTIONS, currentVal);
      return;
    }

    if (
      field === "startDate" ||
      field === "endDate" ||
      field === "placedDate" ||
      el.dataset.inputType === "date"
    ) {
      const dateVal = normalizeDateValue(currentVal);
      el.innerHTML = `<input type="date" class="info-input" data-input-field="${field}" value="${String(dateVal).replace(/"/g, "&quot;")}">`;
      return;
    }

    el.innerHTML = `<input type="text" class="info-input" data-input-field="${field}" value="${String(currentVal).replace(/"/g, "&quot;")}">`;
  });
}

function exitEditModeAndSave() {
  const inputs = document.querySelectorAll(".info-input");
  const draft = { ...currentProduct };

  inputs.forEach((input) => {
    const field = input.dataset.inputField;
    if (field) {
      draft[field] = input.value.trim();
    }
  });

  const errMsg = validateFormValues(draft);
  if (errMsg) {
    setError(errMsg);
    return;
  }

  currentProduct = {
    ...draft,
    isNew: false
  };

  setError("");
  saveProductToStorage();

  isEditing = false;
  if (editBtn) {
    editBtn.textContent = "Edit";
    editBtn.classList.remove("saving");
  }

  renderProductDetails();
}

if (editBtn) {
  editBtn.addEventListener("click", () => {
    if (!isEditing) {
      enterEditMode();
    } else {
      exitEditModeAndSave();
    }
  });
}

/* "Delete" Button Handler */
if (deleteBtn) {
  deleteBtn.addEventListener("click", () => {
    const confirmed = confirm("Are you sure you want to delete this digital product?");
    if (!confirmed) return;

    const deletedIds = JSON.parse(localStorage.getItem("deletedProductIds") || "[]");
    if (!deletedIds.includes(productId)) {
      deletedIds.push(productId);
      localStorage.setItem("deletedProductIds", JSON.stringify(deletedIds));
    }

    try {
      storedProducts = JSON.parse(localStorage.getItem("digitalProductsStore") || "{}");
    } catch {
      storedProducts = {};
    }
    delete storedProducts[productId];
    try {
      localStorage.setItem("digitalProductsStore", JSON.stringify(storedProducts));
    } catch (_) {}

    window.location.href = "home.html";
  });
}

renderProductDetails();

if (isAddMode) {
  enterEditMode();
}