(function() {
    const SUPPORTED_LOCALES = ["ja", "ru"];
    const PREFERRED_LANG_KEY = "preferredLang";

    // The dev server (`pnpm start`) only builds the default locale, so
    // redirecting to /ja or /ru would 404 for local contributors.
    if (["localhost", "127.0.0.1"].includes(window.location.hostname)) {
        return;
    }

    const currentPath = window.location.pathname;
    const currentLocale = SUPPORTED_LOCALES.includes(currentPath.split("/")[1])
        ? currentPath.split("/")[1]
        : "en";
    const storedLang = localStorage.getItem(PREFERRED_LANG_KEY);

    // Remember explicit locale switches so the choice persists across sessions
    // and is never overridden by redirects. Any same-origin link that changes
    // the URL's locale counts: the navbar dropdown on desktop
    // (a.dropdown__link) and the locale entries in the mobile sidebar
    // (a.menu__link) both qualify.
    document.addEventListener("click", (event) => {
        const link = event.target.closest("a[href]");
        if (!link) {
            return;
        }
        try {
            const url = new URL(link.href);
            if (url.origin !== window.location.origin) {
                return;
            }
            const segment = url.pathname.split("/")[1];
            const linkLocale = SUPPORTED_LOCALES.includes(segment) ? segment : "en";
            if (linkLocale !== currentLocale) {
                localStorage.setItem(PREFERRED_LANG_KEY, linkLocale);
            }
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
