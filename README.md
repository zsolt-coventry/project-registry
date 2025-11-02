# Projekt Nyilvántartó App

Ez a projekt tartalmazza a teljes frontendet: Vue 3 (Composition API), Vue Router, Pinia,
Tailwind CSS, composables (useProjects, useProjectStorage, useValidation, useFilters, useToast),
utilok, egységtesztek (Vitest) és Dockerfile.

## Telepítés és futtatás

```bash
npm install
npm run dev
```

## Tesztek

```bash
npm run test
```

## Docker (dev server)

```bash
docker build -t project-tracker-full .
docker run -p 5173:5173 project-tracker-full
```
