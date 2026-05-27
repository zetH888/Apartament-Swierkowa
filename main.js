const nav = document.getElementById("mainNav");
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuPanel = document.getElementById("mobileMenuPanel");
const mobileMenuCloseButton = document.getElementById("mobileMenuCloseButton");

function setMobileMenuOpen(isOpen) {
    if (!mobileMenuButton || !mobileMenu) return;

    mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.classList.toggle("hidden", !isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("overflow-hidden", isOpen);
}

window.addEventListener("scroll", () => {
    if (!nav) return;

    if (window.scrollY > 50) {
        nav.classList.add("shadow-md");
        nav.style.background = "rgba(255, 255, 255, 0.6)";
        return;
    }

    nav.classList.remove("shadow-md");
    nav.style.background = "rgba(255, 255, 255, 0.4)";
});

if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
        const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
        setMobileMenuOpen(!isOpen);
    });

    if (mobileMenuCloseButton) {
        mobileMenuCloseButton.addEventListener("click", () => setMobileMenuOpen(false));
    }

    document.addEventListener("click", (event) => {
        const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
        if (!isOpen) return;

        const target = event.target;
        if (!(target instanceof Element)) return;
        if (mobileMenuButton.contains(target)) return;
        if (mobileMenuPanel && mobileMenuPanel.contains(target)) return;

        setMobileMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        setMobileMenuOpen(false);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMobileMenuOpen(false));
    });
}
