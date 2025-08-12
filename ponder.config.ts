// ponder.config.ts (Updated for new Ponder API)

import { createConfig } from "ponder";
import { http } from "viem";
import { BoringVaultAbi } from "./abis/BoringVaultAbi";
import { RewardManagerAbi } from "./abis/RewardManagerAbi";

export default createConfig({
  chains: {
    coreTestnet: {
      id: 31337,
      // rpc: http(process.env.PONDER_RPC_URL_CORE || "https://rpc.test2.btcs.network"),
      rpc : http("http://127.0.0.1:8545")
    },
  },
  contracts: {
    BoringVaultUSDC: {
      chain: "coreTestnet",
      abi: BoringVaultAbi,
      address: "0xa0c3589e2Eb39170496229c97166C5F29A06840E",
      startBlock: 0,
    },
    BoringVaultUSDT: {
      chain: "coreTestnet",
      abi: BoringVaultAbi,
      address: "0xe950f946A7A176D5Bd82aCea21bC631Ee03286bF",
      startBlock: 0,
    },
    BoringVaultVLTN: {
      chain : "coreTestnet",
      abi: BoringVaultAbi,
      address: "0x3a56df2c519C7b294064d93F0C6059fB642Da5fE",
      startBlock: 0,
      
    },
    RewardManager: {
      chain : "coreTestnet",
      abi: RewardManagerAbi,
      address: "0xBb5A9Bf5b3E2806d396D69D7bcF5a070cabDAa6B",
      startBlock: 0,
    },
  },
});
