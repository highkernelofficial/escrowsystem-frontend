# FRESCROW — Next.js 16 Web Application Frontend 🌐🎨

[![Next.js 16](https://img.shields.io/badge/Next.js-16.2.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Pera Wallet](https://img.shields.io/badge/Pera_Wallet-Connect_1.5.2-FF6B00?style=for-the-badge&logo=walletconnect&logoColor=white)](https://perawallet.app/)

**FRESCROW Frontend** is a modern, high-fidelity Web3 platform built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, and Pera Wallet Connect. It provides clients and freelancers with an intuitive, cyber-glassmorphic workspace to post projects, auto-generate AI milestones, deploy PyTeal escrow contracts on Algorand, submit deliverables, trigger AI code reviews, and release on-chain milestone payments.

---

## ✨ Key Interfaces & Features

### 1. 👛 Pera Wallet Authentication (`WalletContext.tsx`, `WalletButton.tsx`)
- **Seamless Web3 Login**: Integrates `@perawallet/connect` configured for Algorand Testnet (Chain ID `416002`).
- **Cryptographic Signature Auth**: Obtains a cryptographic challenge nonce from the Spring Boot backend, prompts user to sign via Pera Wallet, verifies the public key signature, and stores the JWT session token in `localStorage`.
- **Auto Reconnect & Disconnect**: Automatically recovers session state on reload and handles disconnect events cleanly.

### 2. 📝 Client Project Posting & AI Milestone Generator (`PostProjectForm.tsx`)
- **AI Milestone Assistance**: Clients input project title, tech stack, budget, and description. With one click, the system queries the AI engine to generate 3-5 balanced milestones with automatic budget percentage splits.
- **Smart Contract Deployment**: Enables one-click PyTeal contract creation on the Algorand Testnet directly from the dashboard.
- **Escrow Funding**: Builds an atomic transaction group sending total project funds to the smart contract address.

### 3. 📊 Client Dashboard & Deliverable Management (`OwnedProjectDetails.tsx`)
- **Real-Time Project Tracking**: View owned projects, funding status, app IDs, and milestone progress.
- **AI Deliverable Review**: Trigger AI review on submitted GitHub repositories. The AI agent inspects repo structure, codebase, and `README.md`, assigning a quality score (0-100) and recommendation feedback.
- **On-Chain Milestone Release**: Execute single-call `approve_and_release` smart contract transactions via Pera Wallet to transfer milestone funds to the freelancer.

### 4. 💼 Freelancer Workspace & Marketplace (`MyWorkDetails.tsx`, `ProjectDetails.tsx`)
- **Project Marketplace**: Browse open projects, filter by tech stack or status, and view milestone breakdowns.
- **Proposal Application**: Submit freelancer applications with estimated completion times and pitch proposals (`ApplicationModal.tsx`).
- **Work Submission**: Upload deliverable evidence (GitHub repository URL, IPFS links, submission notes) for client and AI review.

---

## 🛠️ Tech Stack & Dependencies

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16.2.1 (App Router), React 19.2.4 |
| **Language** | TypeScript 5+ |
| **Styling & UI** | Tailwind CSS v4, Framer Motion 12, Lucide React Icons, clsx, tailwind-merge |
| **Web3 & Blockchain** | `@perawallet/connect` v1.5.2, `algosdk` v3.5.2 |
| **HTTP & API** | Fetch API, Custom REST API wrappers (`api.ts`) |

---

## 📁 Directory Architecture

```
escrowsystem-frontend/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── owned/       # Client Owned Projects view
│   │   │   ├── post/        # Create Project & AI Milestone view
│   │   │   ├── projects/    # Public Marketplace & Search view
│   │   │   └── work/        # Freelancer Assigned Workspace view
│   │   ├── layout.tsx       # Root layout with Wallet & Search providers
│   │   ├── page.tsx         # Main Landing Page
│   │   └── globals.css      # Custom styling & Tailwind imports
│   ├── components/
│   │   ├── About.tsx                 # About FRESCROW section
│   │   ├── ApplicationModal.tsx      # Freelancer project application modal
│   │   ├── DashboardSidebar.tsx      # Sidebar navigation for dashboard
│   │   ├── DashboardTopbar.tsx       # Topbar with wallet badge & quick actions
│   │   ├── DisputeModal.tsx          # Raise dispute modal
│   │   ├── Hero.tsx                  # Landing page hero component
│   │   ├── LoginButton.tsx           # Login trigger button
│   │   ├── MyWorkDetails.tsx         # Freelancer workspace & submission UI
│   │   ├── Navbar.tsx                # Main navigation bar
│   │   ├── OwnedProjectDetails.tsx   # Client project management & release UI
│   │   ├── PostProjectForm.tsx       # Project creation & AI milestone form
│   │   ├── ProjectCard.tsx           # Project summary card
│   │   ├── ProjectDetails.tsx        # Detailed project modal/view
│   │   ├── ProtectedView.tsx         # Guard component requiring wallet auth
│   │   ├── Team.tsx                  # Team showcase component
│   │   └── WalletButton.tsx          # Pera Wallet connection button
│   ├── config/
│   │   └── api.ts                    # API base URL & endpoint builder
│   ├── context/
│   │   ├── SearchContext.tsx         # Global search state context
│   │   └── WalletContext.tsx         # Pera Wallet & JWT auth context
│   ├── hooks/                        # Custom React hooks
│   └── lib/
│       ├── mockData.ts               # Sample project data for offline previews
│       └── utils.ts                  # Classname merge & helper utilities
├── public/                           # Static image assets & icons
├── next.config.ts                    # Next.js configuration settings
├── package.json                      # Node package manifest
└── README.md
```

---

## 🚀 Environment Setup & Local Execution

### 1. Environment Configuration
Create a `.env.local` file in the root directory:

```env
# Spring Boot Backend API Base URL
NEXT_PUBLIC_API_URL=http://localhost:8080

# Algorand Network Configuration
NEXT_PUBLIC_ALGORAND_NETWORK=testnet
```

### 2. Installation
Install the project dependencies using `npm`:

```bash
npm install
```

### 3. Development Server
Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser to view the application.

---

## 📦 Production Build & Deployment

To generate an optimized production build:

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

### Deployment Platforms
- **Vercel** (Recommended): Connect repository to Vercel, set `NEXT_PUBLIC_API_URL` environment variable, and deploy.
- **Netlify / AWS Amplify**: Configure Next.js build command (`npm run build`) and set environment variables.
