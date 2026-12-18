# Book Catalog: Next.js Frontend

The frontend half of a full-stack book catalog. It's a **Next.js + TypeScript** app that lists books and shows their details, served by a **Django REST Framework** API.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white) ![Django REST](https://img.shields.io/badge/API-Django_REST-092E20?logo=django&logoColor=white)

> **Backend:** [Python-Book-Catalog-API](https://github.com/Skyz03/Python-Book-Catalog-API)

## Features

- **Book list** page backed by the API
- **Book detail** page at `/books/[id]` using a dynamic route
- A **typed API client** (`src/lib/api.ts`) with error handling

## How the two repos fit together

```
Next.js (this repo) ──HTTP──▶ Django REST Framework (Python-Book-Catalog-API)
  /             →  GET /api/books/
  /books/[id]   →  GET /api/books/{id}/
```

## Getting started

1. Start the API from [Python-Book-Catalog-API](https://github.com/Skyz03/Python-Book-Catalog-API) on `http://localhost:8000`.
2. Then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.
