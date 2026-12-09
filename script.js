
// MENU NAVBAR
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Tutup menu setelah memilih navigasi
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// ANIMASI SAAT SCROLL
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// MODAL FOTO SERTIFIKAT
const certificateImages = document.querySelectorAll(".certificate-img");
const modal = document.getElementById("certificateModal");
const modalImage = document.getElementById("modalImage");
const modalClose = document.getElementById("modalClose");

certificateImages.forEach(image => {
    image.addEventListener("click", () => {
        modalImage.src = image.src;
        modal.classList.add("show");
    });
});

function closeModal() {
    modal.classList.remove("show");
    modalImage.src = "";
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});

// TAHUN OTOMATIS
document.getElementById("year").textContent =
    new Date().getFullYear();

// NAVBAR AKTIF SESUAI SECTION
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});
