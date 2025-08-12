// ponder.schema.ts
import { onchainTable } from "ponder";

export const VaultSnapshot = onchainTable("VaultSnapshot", (t) => ({
  id: t.text().primaryKey(),
  vaultAddress: t.text(),
  timestamp: t.integer(),
  totalAssets: t.bigint(),
  totalShares: t.bigint(),
  rewardRate: t.bigint(),
}));