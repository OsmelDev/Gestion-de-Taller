/**
 * Standard PostCSS setup for TailwindCSS + autoprefixer.
 * Using the built-in Tailwind PostCSS plugin avoids needing the
 * optional `@tailwindcss/postcss` package and removes the runtime
 * "Cannot find module '@tailwindcss/postcss'" error.
 */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
