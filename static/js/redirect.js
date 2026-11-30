(function() {
    const SUPPORTED_LOCALES = ["ja", "ru"];
    const PREFERRED_LANG_KEY = "preferredLang";

    const localeOfPath = (pathname) => {
        const segment = pathname.split("/")[1];
        return SUPPORTED_LOCALES.includes(segment) ? segment : "en";
    };

    const currentPath = window.location.pathname;
    const currentLocale = localeOfPath(currentPath);
    const storedLang = localStorage.getItem(PREFERRED_LANG_KEY);

    // Remember explicit locale switches made via the navbar dropdown so the
    // choice persists across sessions and is never overridden by redirects.
    document.addEventListener("click", (event) => {
        const link = event.target.closest("a.dropdown__link");
        if (!link) {
            return;
        }
        try {
            localStorage.setItem(PREFERRED_LANG_KEY, localeOfPath(new URL(link.href).pathname));
        } catch {
            // Invalid href - ignore.
        }
    });

    const browserLang = navigator.language.slice(0, 2);
    const target = storedLang || (SUPPORTED_LOCALES.includes(browserLang) ? browserLang : "en");

    if (target === currentLocale) {
        return;
    }

    const newPath = target === "en"
        ? currentPath.replace(/^\/(ja|ru)/, "") || "/"
        : `/${target}${currentPath.replace(/^\/(ja|ru)/, "")}`;
    window.location.replace(newPath + window.location.search + window.location.hash);
})();
