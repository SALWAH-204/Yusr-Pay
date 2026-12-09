# Yusr Pay | يُسر

**A digital wallet prototype designed around the needs of Hajj and Umrah visitors.**

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)

## Overview

Yusr Pay explores a more convenient digital payment experience for pilgrims visiting Saudi Arabia. The prototype brings wallet management, payment workflows, nearby services and user assistance into a single interface.

## Key features

- Pilgrim dashboard with wallet balance, transfers, deposits, withdrawals and transaction history.
- Merchant dashboard with payment tools, reporting and analytics interfaces.
- Administrative dashboard with user management and system monitoring interfaces.
- Authentication, session handling and role-based dashboard navigation.
- QR and NFC payment workflows, including sample transaction data.
- Digital assistant interface, nearby services, bookings and support screens.
- Arabic and English localization with RTL support.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React and TypeScript | Component-based application and typed state |
| Supabase | Authentication and backend client integration |
| Firebase | Data and transaction utility modules |
| CSS and reusable UI components | Interface styling |
| Web NFC | Experimental NFC interaction where supported |

## Repository structure

```text
App.tsx                  # Main application and session routing
components/              # Screens and reusable UI
  pilgrim/               # Pilgrim dashboard modules
  business/              # Merchant dashboard modules
  admin/                 # Administrative dashboard modules
  ui/                    # Shared UI components
utils/
  firebase/              # Firebase integration utilities
  supabase/              # Supabase client configuration
  language/              # Localization context
styles/                  # Global styles
YuserPayApp/             # Incomplete historical React Native dependency experiment
YuserPayAppNew/          # Incomplete historical React Native dependency experiment
```

## Project status

This is a development prototype, not a licensed or production-ready financial service. Some workflows use demonstration data. Live payment settlement, financial compliance, production security, and AI capabilities have not been independently validated.

## Development notes

The root is the intended React web application. Node.js 20+ is required. From the repository root:

```bash
npm install
npm run dev
```

To attempt a production build, run `npm run build`. The Vite entry point, package manifest and Tailwind setup have been added; the dependency install and build have not yet been independently verified. The old root lockfile was empty and has been removed; `npm install` will generate a new one. The two React Native experiment directories do not contain a complete mobile app and are not runnable as standalone projects.

The original Figma image exports are not included. A Vite resolver uses a clearly marked placeholder until the original PNG exports are placed under `assets/figma/` using their original hashed filenames. The four identified references are `79da1575f8630e6f1789d79185d637cc62f30673.png`, `4e0b85f433b22c71d42bbe08820fea807b479155.png`, `92df0405395e63a6335f03364fc7879f4a1e1076.png`, and `7289e0890a545d135cad8b6480c77bdce1654320.png`.

The existing Supabase and Firebase integration is unchanged. Authentication, API endpoints and payment flows require working test backend services; access controls have not been verified.

Never use real financial information or production credentials in a demonstration.

## Future development

- Verify dependency installation and the production build; commit a generated lockfile.
- Validate payment integration and transaction security.
- Explore temporary wallet lifecycle and balance refund workflows for visitors.
- Extend multilingual and accessibility support.
- Review backend access controls, dependency management and privacy requirements.

## Portfolio

Part of the [SALWAH-204](https://github.com/SALWAH-204) project portfolio, demonstrating fintech product prototyping, component-based development, authentication workflows and multilingual interface design.

See [Attributions.md](Attributions.md) for existing attribution information.
