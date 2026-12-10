/* GYM HEADER — Smart URL Detection */
const header = document.querySelector('header');

if (header) {
    // Check if the current URL ends with index.html, or is the root folder
    const isHome = window.location.pathname.endsWith('index.html') || 
                   window.location.pathname.endsWith('/') || 
                   window.location.pathname === '';

    if (isHome) {
        /* HOMEPAGE: Transparent at top, solid on scroll */
        const handleScroll = () => {
            if (window.scrollY > 500) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };
        
        // Listen for scroll
        window.addEventListener('scroll', handleScroll);
        
        // Run once on load (in case they refreshed halfway down the page)
        handleScroll();
        
    } else {
        /* INNER PAGES: Solid from the very beginning */
        header.classList.add('scrolled');
    }
}

/* AUTO-SELECT PACKAGE FROM MEMBERSHIP PAGE */
const urlParams = new URLSearchParams(window.location.search);
const selectedPlan = urlParams.get('plan');

if (selectedPlan) {
    // We look for the radio button that matches the plan in the URL (e.g. "pkg-basic")
    const planRadio = document.getElementById('pkg-' + selectedPlan);
    
    if (planRadio) {
        planRadio.checked = true; // This automatically selects the radio button!
    }
}