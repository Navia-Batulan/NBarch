/* =================================
   HERO IMAGE SLIDESHOW
================================= */

const slides = document.querySelectorAll(".slide");
const slideNumber = document.querySelector(".slide-number");

let currentSlide = 0;

function showNextSlide() {

    if (slides.length === 0) return;

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");

    if (slideNumber) {
        let number = String(currentSlide + 1).padStart(2, "0");
        let total = String(slides.length).padStart(2, "0");

        slideNumber.textContent = `${number} / ${total}`;
    }
}

if (slides.length > 1) {
    setInterval(showNextSlide, 3000);
}


/* =================================
   PROJECT SLIDER
================================= */

const projectSlider = document.getElementById("projectSlider");
const projectCards = document.querySelectorAll(
    "#projectSlider .project-card"
);

const projectCounter = document.getElementById("projectCounter");

const projectPrev = document.getElementById("projectPrev");
const projectNext = document.getElementById("projectNext");

function updateProjectCounter() {

    if (!projectSlider || !projectCounter) return;

    const card = projectCards[0];

    if (!card) return;

    const cardWidth = card.offsetWidth;
    const gap = parseFloat(
        getComputedStyle(projectSlider).gap
    ) || 0;

    const position = Math.round(
        projectSlider.scrollLeft / (cardWidth + gap)
    );

    const current = Math.min(
        position + 1,
        projectCards.length
    );

    projectCounter.textContent =
        `${String(current).padStart(2, "0")} — ${String(projectCards.length).padStart(2, "0")}`;
}

if (projectNext && projectSlider) {

    projectNext.addEventListener("click", () => {

        projectSlider.scrollBy({
            left: projectSlider.clientWidth * 0.75,
            behavior: "smooth"
        });

    });

}

if (projectPrev && projectSlider) {

    projectPrev.addEventListener("click", () => {

        projectSlider.scrollBy({
            left: -projectSlider.clientWidth * 0.75,
            behavior: "smooth"
        });

    });

}

if (projectSlider) {

    projectSlider.addEventListener(
        "scroll",
        updateProjectCounter
    );

    window.addEventListener("resize", updateProjectCounter);

    updateProjectCounter();
}


/* =================================
   PROJECT PREVIEW MODAL
================================= */

const projectModal = document.getElementById("projectModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");

const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

let currentProject = 0;

const projectDescriptions = [
    "A peaceful residential space combining natural materials, warm tones, and timeless minimalist design.",

    "An organic modern home inspired by natural textures, greenery, and comfortable everyday living.",

    "A modern residence where simplicity and elegance come together in a balanced interior.",

    "A welcoming and sophisticated space designed around comfort and modern lifestyle."
];

function openProject(index) {

    if (!projectCards.length || !projectModal) return;

    currentProject =
        (index + projectCards.length) % projectCards.length;

    const project = projectCards[currentProject];

    const image = project.querySelector(".project-image img");
    const title = project.querySelector(".project-info h3");
    const category = project.querySelector(".project-info p");

    modalImage.src = image.src;
    modalImage.alt = image.alt;

    modalTitle.textContent = title.textContent;
    modalCategory.textContent = category.textContent;

    modalDescription.textContent =
        projectDescriptions[currentProject];

    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();
}

function closeProject() {

    if (!projectModal) return;

    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

// CLICK EACH PROJECT

projectCards.forEach((project, index) => {

    project.addEventListener("click", () => {
        openProject(index);
    });

    project.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProject(index);
        }

    });

});

// MODAL PREVIOUS

if (modalPrev) {

    modalPrev.addEventListener("click", () => {
        openProject(currentProject - 1);
    });

}

// MODAL NEXT

if (modalNext) {

    modalNext.addEventListener("click", () => {
        openProject(currentProject + 1);
    });

}

// CLOSE BUTTON

if (modalClose) {
    modalClose.addEventListener("click", closeProject);
}

// CLICK OUTSIDE MODAL

if (projectModal) {

    projectModal.addEventListener("click", (event) => {

        if (event.target === projectModal) {
            closeProject();
        }

    });

}

// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        projectModal &&
        projectModal.classList.contains("active")
    ) {
        closeProject();
    }

});