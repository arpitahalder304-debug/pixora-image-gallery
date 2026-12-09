
// ======================================
// PIXORA - INTERACTIVE IMAGE STUDIO
// ======================================

// Gallery elements
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

// Preview elements
const lightbox = document.getElementById("lightbox");
const previewImage = document.getElementById("previewImage");

const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const resetBtn = document.getElementById("resetBtn");

// Effect buttons
const previewEffectButtons =
    document.querySelectorAll(".preview-effect");

// Adjustment sliders
const brightnessSlider = document.getElementById("brightness");
const contrastSlider = document.getElementById("contrast");
const saturationSlider = document.getElementById("saturation");
const intensitySlider = document.getElementById("intensity");

// Slider value displays
const brightnessValue = document.getElementById("brightnessValue");
const contrastValue = document.getElementById("contrastValue");
const saturationValue = document.getElementById("saturationValue");
const intensityValue = document.getElementById("intensityValue");

// Gallery navigation
let currentImages = [];
let currentIndex = 0;

// Selected effect
let selectedEffect = "none";

// ======================================
// GET VISIBLE GALLERY IMAGES
// ======================================

function updateVisibleImages() {
    currentImages = Array.from(galleryItems).filter(
        item => !item.classList.contains("hide")
    );
}

// ======================================
// UPDATE SLIDER VALUES
// ======================================

function updateSliderLabels() {
    brightnessValue.textContent = brightnessSlider.value + "%";
    contrastValue.textContent = contrastSlider.value + "%";
    saturationValue.textContent = saturationSlider.value + "%";
    intensityValue.textContent = intensitySlider.value + "%";
}

// ======================================
// IMAGE EFFECTS
// ======================================

function getEffectFilter() {

    const amount = Number(intensitySlider.value) / 100;

    switch (selectedEffect) {

        case "vintage":
            return `sepia(${0.65 * amount})
                    contrast(${1 + 0.1 * amount})
                    saturate(${1 - 0.2 * amount})`;

        case "grayscale":
            return `grayscale(${amount})`;

        case "sepia":
            return `sepia(${amount})`;

        case "dreamy":
            return `saturate(${1 + 0.5 * amount})
                    brightness(${1 + 0.15 * amount})
                    blur(${amount}px)`;

        case "neon":
            return `saturate(${1 + amount})
                    contrast(${1 + 0.3 * amount})
                    hue-rotate(${35 * amount}deg)`;

        default:
            return "none";
    }
}

// ======================================
// APPLY ALL IMAGE ADJUSTMENTS
// ======================================

function applyAdjustments() {

    const brightness = Number(brightnessSlider.value) / 100;
    const contrast = Number(contrastSlider.value) / 100;
    const saturation = Number(saturationSlider.value) / 100;

    const effectFilter = getEffectFilter();

    previewImage.style.filter = `
        brightness(${brightness})
        contrast(${contrast})
        saturate(${saturation})
        ${effectFilter}
    `;

    updateSliderLabels();
}

// ======================================
// SELECT AN IMAGE EFFECT
// ======================================

previewEffectButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedEffect = button.dataset.effect;

        previewEffectButtons.forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        applyAdjustments();

    });

});

// ======================================
// SLIDER EVENT LISTENERS
// ======================================

brightnessSlider.addEventListener("input", applyAdjustments);
contrastSlider.addEventListener("input", applyAdjustments);
saturationSlider.addEventListener("input", applyAdjustments);
intensitySlider.addEventListener("input", applyAdjustments);

// ======================================
// RESET IMAGE ADJUSTMENTS
// ======================================

function resetAdjustments() {

    brightnessSlider.value = 100;
    contrastSlider.value = 100;
    saturationSlider.value = 100;
    intensitySlider.value = 100;

    selectedEffect = "none";

    previewEffectButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.effect === "none"
        );
    });

    applyAdjustments();
}

resetBtn.addEventListener("click", resetAdjustments);

// ======================================
// OPEN IMAGE PREVIEW
// ======================================

function openPreview(index) {

    updateVisibleImages();

    if (currentImages.length === 0) return;

    currentIndex = index;

    showImage();

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}

// ======================================
// DISPLAY CURRENT IMAGE
// ======================================

function showImage() {

    if (currentImages.length === 0) return;

    const image = currentImages[currentIndex].querySelector("img");

    previewImage.src = image.src;
    previewImage.alt = image.alt;

    resetAdjustments();
}

// ======================================
// NEXT IMAGE
// ======================================

function nextImage() {

    if (currentImages.length === 0) return;

    currentIndex++;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    showImage();
}

// ======================================
// PREVIOUS IMAGE
// ======================================

function previousImage() {

    if (currentImages.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    showImage();
}

// ======================================
// CLOSE IMAGE PREVIEW
// ======================================

function closePreview() {

    lightbox.classList.remove("show");

    previewImage.src = "";
    previewImage.style.filter = "none";

    document.body.style.overflow = "";
}

// ======================================
// GALLERY IMAGE CLICK
// ======================================

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleImages();

        const index = currentImages.indexOf(item);

        if (index !== -1) {
            openPreview(index);
        }

    });

});

// ======================================
// NAVIGATION BUTTONS
// ======================================

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);
closeBtn.addEventListener("click", closePreview);

// Close when clicking outside the editor
lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closePreview();
    }

});

// ======================================
// CATEGORY FILTERS
// ======================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

        updateVisibleImages();

    });

});

// ======================================
// KEYBOARD NAVIGATION
// ======================================

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closePreview();
    }

});

// ======================================
// INITIAL SETUP
// ======================================

updateVisibleImages();
updateSliderLabels();
