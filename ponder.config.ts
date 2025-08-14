// ponder.config.ts (Updated for new Ponder API)

import { createConfig } from "ponder";
import { http } from "viem";
import { BoringVaultAbi } from "./abis/BoringVaultAbi";
import { RewardManagerAbi } from "./abis/RewardManagerAbi";

export default createConfig({
  database: {
		kind: "postgres",
		connectionString: "postgresql://postgres:password@localhost:5433/ponder",
	},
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
      address: "0xC9a43158891282A2B1475592D5719c001986Aaec",
      startBlock: 0,
    },
    // BoringVaultUSDT: {
    //   chain: "coreTestnet",
    //   abi: BoringVaultAbi,
    //   address: "0x1c85638e118b37167e9298c2268758e058DdfDA0",
    //   startBlock: 0,
    // },
    // BoringVaultVLTN: {
    //   chain : "coreTestnet",
    //   abi: BoringVaultAbi,
    //   address: "0x367761085BF3C12e5DA2Df99AC6E1a824612b8fb",
    //   startBlock: 0,
    // },
    RewardManager: {
      chain : "coreTestnet",
      abi: RewardManagerAbi,
      address: "0x46b142DD1E924FAb83eCc3c08e4D46E82f005e0E",
      startBlock: 0,
    },
  },
});
