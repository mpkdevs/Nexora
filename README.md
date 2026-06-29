# Nexora Web Frontend

`apps/web` is the core frontend application for Nexora, the AI-powered RPG coding academy.

This app delivers the polished user-facing experience for the platform, including:

- **Landing experience** with a cyberpunk SaaS design system
- **Login/signup flows** with client-side navigation and validation-ready routing
- **Password recovery and verification** screens for secure account workflows
- **Feature storytelling** through product-focused pages like About, Terms, and Privacy
- **Test pages and hidden routes** for prototype navigation scenarios

## What This Frontend Does

The web app is built to showcase a real startup product experience. It focuses on:

- **High-quality visuals** using glassmorphism, neon accents, and dark UI tones
- **Clear user journeys** for onboarding, authentication, and content discovery
- **Reusable components** such as glass panels, feature cards, and a shared site header
- **Static and interactive pages** with clean layouts and consistent spacing
- **Future extendability** for AI integrations, dashboard features, and live training modules

## Key Pages

- `/` — Homepage with platform positioning and CTA buttons
- `/about` — Product story and brand mission
- `/login` — Secure sign-in flow for returning users
- `/signup` — Registration flow with policy acceptance and OAuth-style buttons
- `/forgot-password` — Recovery request page for reset actions
- `/verify-code` — Verification code entry screen
- `/terms` — Terms of Service page styled for SaaS legal copy
- `/privacy` — Privacy Policy page with data handling disclosures
- `/testpage` — Simple test route used for post-auth navigation flow

## Local Development

From the repo root, run:

```bash
pnpm install
pnpm --dir apps/web dev
```

Then open [http://localhost:3000](http://localhost:3000) to view the web app.

## Structure

- `app/` — Next.js App Router pages and layout files
- `components/ui/` — Reusable UI components shared across pages
- `globals.css` — Theme styles, custom buttons, form inputs, and glow effects

## Notes for Frontend Developers

- The UI uses **Next.js App Router** page conventions
- Client interactions are handled with `"use client"` on pages with form handlers
- Navigation to `/testpage` is used as a prototype confirmation flow after signup/login
- The header is a shared component used across auth and marketing pages

## Why This Matters

This frontend is not just a template — it is a product-grade interface that illustrates how a developer learning platform can feel premium, structured, and ready for expansion into real AI coaching experiences.
