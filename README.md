## Vet App — Estructura del proyecto

Este documento describe la arquitectura de carpetas y archivos principales del proyecto.

### Estructura

```
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ not-found.tsx
│  ├─ page.tsx
│  ├─ search/
│  │  └─ page.tsx
│  └─ veterinary/
│     └─ [id]/
│        ├─ page.tsx
│        └─ vet-details-content.tsx
├─ assets/
│  └─ index.ts
├─ components/
│  ├─ context/
│  │  ├─ index.ts
│  │  ├─ providers.tsx
│  │  └─ theme-provider.tsx
│  ├─ filter/
│  │  ├─ index.ts
│  │  ├─ search-filters.tsx
│  │  ├─ search-form.tsx
│  │  └─ search-results.tsx
│  ├─ landing/
│  │  ├─ benefits-section.tsx
│  │  ├─ hero-section.tsx
│  │  ├─ how-it-works.tsx
│  │  └─ index.ts
│  ├─ layout/
│  │  ├─ footer.tsx
│  │  ├─ header.tsx
│  │  └─ index.ts
│  ├─ modal/
│  │  ├─ index.ts
│  │  └─ photo-gallery.tsx
│  ├─ ui/             # 56 *.tsx, 1 *.ts (biblioteca de UI)
│  ├─ map-wrapper.tsx
│  ├─ vet-card.tsx
│  └─ vet-map.tsx
├─ components.json
├─ hooks/
│  ├─ use-mobile.ts
│  └─ use-toast.ts
├─ lib/
│  └─ utils.ts
├─ mock/
│  ├─ content.ts
│  ├─ index.ts
│  └─ veterinaries.ts
├─ schemas/
│  ├─ index.ts
│  └─ search.schema.ts
├─ service/
│  ├─ api-general.ts
│  ├─ index.ts
│  ├─ service.hook/
│  │  ├─ index.ts
│  │  └─ use-veterinaries.ts
│  └─ use-cases/
│     ├─ index.ts
│     └─ veterinary.use-case.ts
├─ store/
│  ├─ index.ts
│  └─ vet-finder.store.ts
├─ styles/
│  └─ globals.css
├─ tsconfig.json
├─ types/
│  └─ index.ts
└─ utils/
   └─ index.ts
```

### Notas

