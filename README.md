# Local Event Finder - Abstract AGW dApp

Discover hyper-local, niche events powered by Abstract blockchain.

## Features

- **Hyper-Local Discovery**: Find unique events in your neighborhood
- **Gasless Transactions**: Create and attend events without paying gas fees via Abstract's account abstraction
- **Social Login**: Connect with email, Google, Apple, or passkeys - no seed phrases needed
- **Reputation System**: Blockchain-powered trust and verification for organizers
- **Community Building**: Connect with like-minded people at niche events

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Abstract Global Wallet (AGW)** for seamless authentication
- **Wagmi v2** & **Viem v2** for blockchain interactions
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Integration

This dApp is built on Abstract Testnet (Chain ID: 11124) and uses:

- **AbstractWalletProvider** for global wallet state
- **AGW React hooks** for authentication and transactions
- **Native Account Abstraction** for gasless user experience
- **Social Login** support (email, Google, Apple, passkeys)

## Smart Contract Integration

The app demonstrates gasless transactions for:
- Event creation
- RSVP/attendance tracking
- Reputation updates
- Feedback submission

All transactions are processed through Abstract's relayer, providing a seamless Web2-like experience.

## Deployment

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Learn More

- [Abstract Documentation](https://docs.abs.xyz)
- [Abstract Global Wallet](https://docs.abs.xyz/abstract-global-wallet)
- [Next.js Documentation](https://nextjs.org/docs)
