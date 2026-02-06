# [OCTOPORTO] — DESIGNER & DEV DOSSIER
## EST. 2026 // VERSION 1.0.0

A high-contrast, brutalist-inspired portfolio built for speed, visual impact, and raw aesthetics. No soft shadows, no rounded corners (except for the mockups), just pure logic and bold typography.

---

### [01] TECH STACK
- **FRAMEWORK:** [Next.js 15](https://nextjs.org/) (App Router)
- **STYLING:** [Tailwind CSS](https://tailwindcss.com/)
- **LANGUAGE:** [TypeScript](https://www.typescript.org/)
- **ANIMATIONS:** [Framer Motion / Tailwind Animate]
- **DEPLOYMENT:** [Vercel]

---

### [02] ARCHITECTURE (MODULAR SYSTEM)

I've structured this project to be highly scalable by separating layouts based on content types:

```text
├── app/
│   ├── about/            # The Dossier (Bio & Stats)
│   ├── contact/          # The Gateway (High-Contrast Form)
│   ├── projects/
│   │   ├── page.tsx      # Full Archive (List View)
│   │   └── [id]/         # Dynamic Router
├── components/
│   ├── project/          # Modular Layouts:
│   │   ├── UiDesign.tsx  # Focused on screens & tools
│   │   ├── Coding.tsx    # Terminal style & code blocks
│   │   └── Illustration.tsx # Visual-heavy masonry grid
│   ├── Hero.tsx          # Fluid Typography Header
│   └── Navbar.tsx        # Sticky Navigation
└── constants/            # Single source of truth for all project data
