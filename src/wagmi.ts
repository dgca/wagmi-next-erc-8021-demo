import { cookieStorage, createConfig, createStorage, http } from 'wagmi'
import { base } from 'wagmi/chains'
import { Attribution } from 'ox/erc8021'
import { baseAccount } from 'wagmi/connectors'

// Encode your buider code as an ERC-8021 data suffix
const MY_BUILDER_CODE_SUFFIX = Attribution.toDataSuffix({
  codes: ["bc_foobar"]
})

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [
    baseAccount({
      appName: "Demo app",
    }),
  ],
  storage: createStorage({
    storage: cookieStorage,
  }),
  ssr: true,
  transports: {
    [base.id]: http(),
  },
  // Pass your encoded suffix here to attribute all transactions automatically
  dataSuffix: MY_BUILDER_CODE_SUFFIX
})

declare module 'wagmi' {
  interface Register {
    config: typeof wagmiConfig
  }
}
