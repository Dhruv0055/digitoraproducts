if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('project-arrival');
        arrivals.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('#work [data-category]').forEach(card => arrivals.observe(card));
}