/* Scroll-Spy for Sidebar active links */
const glosarioLinks = document.querySelectorAll('aside a[href^="#"]');
const watchedTargets = [];

glosarioLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target && !watchedTargets.includes(target)) {
        watchedTargets.push(target);
    }
});

const spy = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                document.querySelectorAll('aside a').forEach(a => a.classList.remove('active-link'));

                const links = document.querySelectorAll(`aside a[href="#${id}"]`);
                links.forEach((link) => {
                    link.classList.add('active-link');

                    const parentDetails = link.closest('details');
                    if (parentDetails && !parentDetails.open) {
                        parentDetails.open = true;
                    }
                });
            }
        });
    },
    { rootMargin: '-10% 0px -70% 0px', threshold: 0 }
);

watchedTargets.forEach((target) => spy.observe(target));
