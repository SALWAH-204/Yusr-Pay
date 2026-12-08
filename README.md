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
YuserPayApp/             # React Native experiment
YuserPayAppNew/          # React Native experiment
```

## Project status

This is a development prototype, not a licensed or production-ready financial service. Some workflows use demonstration data. Live payment settlement, financial compliance, production security, and AI capabilities have not been independently validated.

## Development notes

The main source is in the repository root. The repository also contains two React Native experiment directories. A complete reproducible build procedure has not yet been verified. Some source files reference Figma assets and configured backend services. Review dependencies, assets, backend permissions and environment configuration before attempting to run or deploy the application.

Never use real financial information or production credentials in a demonstration.

## Future development

- Establish a reproducible application build.
- Validate payment integration and transaction security.
- Explore temporary wallet lifecycle and balance refund workflows for visitors.
- Extend multilingual and accessibility support.
- Review backend access controls, dependency management and privacy requirements.

## Portfolio

Part of the [SALWAH-204](https://github.com/SALWAH-204) project portfolio, demonstrating fintech product prototyping, component-based development, authentication workflows and multilingual interface design.

See [Attributions.md](Attributions.md) for existing attribution information.
