# 🌸 News Crud App

---

## 🛠️ Stack

### Frontend
- **React 18** + **TypeScript**
- **TypeScript** + **strict types** — type safety from backend to UI
- **Vite** — lightning-fast bundler
- **React Router** — router for SPAs
- **RTK Query** — typed API communication via OpenAPI generator
- **ShadCN UI** — headless components based on Radix UI + Tailwind
- **React Hook Form** — robust and performant form handling
- **ESLint**, **Prettier**, **Husky**, **Lint-staged** — code quality and DX
- **GitHub Pages** — simple deployment

## 🧩 OpenAPI Integration

The project uses OpenAPI schema as a single source of truth:
- Generate **fully typed clients** with `openapi-generator` (with `fetch` and `redux-toolkit` generator)
- Use with **RTK Query** for seamless data fetching
- Inject **auth headers** automatically