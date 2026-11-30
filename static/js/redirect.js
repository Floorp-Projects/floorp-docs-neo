(function() {
    const SUPPORTED_LOCALES = ["ja", "ru"];
    const PREFERRED_LANG_KEY = "preferredLang";

    const currentPath = window.location.pathname;
    const currentLocale = SUPPORTED_LOCALES.includes(currentPath.split("/")[1])
        ? currentPath.split("/")[1]
        : "en";
    const storedLang = localStorage.getItem(PREFERRED_LANG_KEY);

    // Remember explicit locale switches made via the navbar dropdown so the
    // choice persists across sessions and is never overridden by redirects.
    document.addEventListener("click", (event) => {
        const link = event.target.closest("a.dropdown__link");
        if (!link) {
            return;
        }
        try {
            const segment = new URL(link.href).pathname.split("/")[1];
            localStorage.setItem(PREFERRED_LANG_KEY, SUPPORTED_LOCALES.includes(segment) ? segment : "en");
        } catch {
            // Invalid href - ignore.
        }
    });

    let target = storedLang;
    if (!target) {
        const browserLang = navigator.language.slice(0, 2);
        target = SUPPORTED_LOCALES.includes(browserLang) ? browserLang : null;
    }
    if (!target || target === currentLocale) {
        return;
    }

    // Strip a leading locale prefix and collapse slashes so a crafted path
    // like "/ja//evil.example" cannot become a protocol-relative URL.
    const rest = "/" + currentPath.replace(/^\/(ja|ru)/, "").replace(/^\/+/, "");
    const newPath = target === "en" ? rest : `/${target}${rest}`;
    window.location.replace(newPath + window.location.search + window.location.hash);
})();
