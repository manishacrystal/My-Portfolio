# Manisha Dungdung Portfolio

A premium, animated, recruiter-focused developer portfolio for Manisha Dungdung, built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, Lucide icons, shadcn-style UI primitives, and React Three Fiber.

## Highlights

- Enterprise-focused NICE experience section
- Playwright automation, CI/CD, accessibility, localization, and production support emphasis
- DRDO internship section with research-lab visual treatment
- Dark/light theme toggle, scroll progress, cursor glow, smooth scrolling, and subtle Three.js background
- Working resume download at `/Manisha_Dungdung_Resume.pdf`
- Real contact form powered by a Vercel API route and Resend
- Vercel-ready App Router architecture

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Contact Form Environment

Add these variables in Vercel before using the contact form:

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=manishacelina20@gmail.com
CONTACT_FROM_EMAIL=Portfolio <your_verified_sender@yourdomain.com>
```

`CONTACT_FROM_EMAIL` must be a sender/domain verified in Resend. The visitor's email is used as the reply-to address.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Deploy.

## Profile Details

- Resume: `public/Manisha_Dungdung_Resume.pdf`.
- Contact links and profile details live in `src/lib/portfolio-data.ts`.
- Project GitHub buttons point to Manisha's GitHub profile until individual repositories are available.
