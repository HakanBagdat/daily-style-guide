// Astro 7 ile @astrojs/tailwind paketi çalışmadığı için Tailwind doğrudan PostCSS üzerinden bağlanır.
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
