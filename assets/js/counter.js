(function () {
    const list = document.querySelector(".home-stats-list");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!list || reducedMotion || !("IntersectionObserver" in window)) return;

    const DURATION = 1500;
    const counters = list.querySelectorAll("[data-count]");
    counters.forEach(counter => { counter.textContent = "0"; });

    function animate() {
        const start = performance.now();
        function step(now) {
            const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counters.forEach(counter => {
                counter.textContent = Math.round(Number(counter.dataset.count) * eased);
            });
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
            observer.disconnect();
            animate();
        }
    }, { threshold: 0.3 });
    observer.observe(list);
})();
