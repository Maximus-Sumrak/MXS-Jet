document.addEventListener('DOMContentLoaded', () => {
    const filters = document.querySelectorAll('.catalog-filter');

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            const willOpen = !filter.classList.contains('is-open');

            // Keep the filter row visually tidy: only one filter can be active at a time.
            filters.forEach((item) => {
                item.classList.remove('is-open');
                item.setAttribute('aria-pressed', 'false');
            });

            if (willOpen) {
                filter.classList.add('is-open');
                filter.setAttribute('aria-pressed', 'true');
            }
        });
    });
});
