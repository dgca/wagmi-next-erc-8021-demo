# ERC-8021 Data Suffix Demo

A bare bones [Next.js](https://nextjs.org) + [wagmi](https://wagmi.sh) demo showing how to set up a default [ERC-8021](https://eips.ethereum.org/EIPS/eip-8021) data suffix for all transactions.

See [`src/wagmi.ts`](./src/wagmi.ts) for the implementation — it encodes a builder code via `ox/erc8021` and passes it as `dataSuffix` in the wagmi config so every transaction is automatically attributed.

Bootstrapped with [`create-wagmi`](https://github.com/wevm/wagmi/tree/main/packages/create-wagmi).
