# Moore Business Center (MBC)

> **Your place to get more done.**

Moore Business Center (MBC) provides workspace, printing, and business services tailored for small businesses, freelancers, and independent workers in Greenfield, Missouri. We focus on practical services, clear pricing, and personal support, removing the friction from day-to-day business tasks.

## Project Overview

MBC is designed to be a reliable, professional hub for the local community. The project emphasizes transparency, simplicity, and local accountability.

### Core Services

*   **Business Services:** Professional printing (online ordering), notary services (in-office and mobile), faxing, scanning, and document shredding.
*   **Workspace:** Quiet, professional environments including private offices, flexible coworking desks, and a dedicated meeting room.
*   **Mail Services:** Official Commercial Mail Receiving Agency (CMRA) offering virtual mailboxes and virtual office packages with remote mail management.

## Brand & Voice

We follow a **Plainspoken Midwest Professional** tone:
*   **Voice:** "We"
*   **Characteristics:** Professional, calm, supportive, and approachable.
*   **Guiding Principle:** Clarity and usability over complexity. If it adds friction, it's incorrect.

## Site Architecture

The site is organized to prioritize high-intent business services while providing easy access to workspace and mail options.

1.  **Business Services** (Primary Funnel)
2.  **Workspace**
3.  **Mail Services**
4.  **Pricing**
5.  **About**
6.  **Contact / Visit**

## Development Roadmap

See [TODO.md](./TODO.md) for a detailed list of remaining tasks and implementation status.

### MVP Scope
*   Business Services and Online Printing pages.
*   Online printing workflow with file upload and payment.
*   Basic user accounts for order tracking and member management.
*   Transparent pricing engine for all services.
*   Manual scheduling and fulfillment workflows.

### Phase 2 & Beyond
*   Automated online booking for meeting rooms.
*   Online membership billing and recurring payments.
*   Saved print presets for repeat customers.
*   Advanced Admin dashboards for staff operations.

## Technical Setup

### Tech Stack
*   **Framework:** [Nuxt 4](https://nuxt.com/)
*   **UI Library:** [Nuxt UI v4](https://ui.nuxt.com/) (Implementing the [MBC Style Guide](./docs/MBC_Style_Guide.txt))
*   **Language:** TypeScript
*   **Package Manager:** pnpm

### Getting Started

1.  **Install dependencies:**
    ```bash
    pnpm install
    ```

2.  **Run development server:**
    ```bash
    pnpm dev
    ```
    The site will be available at `http://localhost:3000`.

3.  **Build for production:**
    ```bash
    pnpm build
    ```

4.  **Preview production build:**
    ```bash
    pnpm preview
    ```

## Key Policies
*   **Print-as-Submitted:** To maintain efficiency, online orders are printed exactly as submitted without manual correction unless design services are explicitly requested.
*   **No Forced Memberships:** Business services and day passes are available to everyone. Membership is positioned as a convenience and discount benefit, not a requirement.
*   **Local Handling:** All services are fulfilled on-site in Greenfield by local staff.
