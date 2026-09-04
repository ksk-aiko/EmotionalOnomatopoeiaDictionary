import { emotions } from "./data.js";

/**
 * Lazily loads images with the 'lazy-image' class via IntersectionObserver,
 * reading the real source from 'data-src'. Falls back to loading everything
 * immediately when IntersectionObserver isn't available.
 */
function setupImageLazyLoading() {
  const loadImage = (img) => {
    const src = img.getAttribute("data-src");
    if (!src) return;

    img.src = src;
    img.removeAttribute("data-src");
    img.classList.remove("lazy-image");
    img.classList.add("image-loaded");
  };

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".lazy-image").forEach(loadImage);
    return;
  }

  const imageObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadImage(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "50px 0px", threshold: 0.1 }
  );

  document.querySelectorAll(".lazy-image").forEach((img) => {
    imageObserver.observe(img);
  });
}

function createEmotionGrid() {
  const emotionGridSection = document.createElement("section");
  emotionGridSection.className = "container";
  emotionGridSection.setAttribute("aria-label", "Categories of Emotions");

  const emotionCardsContainer = document.createElement("div");
  emotionCardsContainer.className =
    "row d-flex justify-content-center align-items-center";
  emotionCardsContainer.setAttribute("role", "grid");
  emotionCardsContainer.innerHTML = emotions
    .map((emotion, index) => emotion.getHtmlContainerString(index))
    .join("");

  emotionGridSection.append(emotionCardsContainer);

  return emotionGridSection;
}

function createEmotionDetails() {
  const emotionDetailSection = document.createElement("section");
  emotionDetailSection.className = "container-fluid";
  emotionDetailSection.setAttribute(
    "aria-label",
    "Detailed information of Emotions"
  );
  emotionDetailSection.innerHTML = emotions
    .map((emotion, index) => emotion.getDetailSectionString(index))
    .join("");

  return emotionDetailSection;
}

function initializeApp() {
  const targetElement = document.getElementById("target");

  targetElement.appendChild(createEmotionGrid());
  targetElement.appendChild(createEmotionDetails());

  setupImageLazyLoading();
}

document.addEventListener("DOMContentLoaded", initializeApp);
