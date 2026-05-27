window.addEventListener("scroll", () => {
    const nav = document.getElementById("mainNav");
    if (!nav) return;

    if (window.scrollY > 50) {
        nav.classList.add("shadow-md");
        nav.style.background = "rgba(255, 255, 255, 0.6)";
        return;
    }

    nav.classList.remove("shadow-md");
    nav.style.background = "rgba(255, 255, 255, 0.4)";
});
