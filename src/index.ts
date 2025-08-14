import { ponder } from "ponder:registry";
import { BoringVaultAbi } from "../abis/BoringVaultAbi";
import { VaultSnapshot } from "ponder:schema";


// Definisi tipe untuk mengatasi error TypeScript
interface EventContext {
    db: any;
    client: any;
    contracts: any;
    network: any;
}

interface EventLog {
    address: string;
    blockHash: string;
    blockNumber: bigint;
    data: string;
    logIndex: number;
    topics: string[];
    transactionHash: string;
    transactionIndex: number;
}

interface Block {
    timestamp: bigint;
    number: bigint;
    hash: string;
}

interface EventParams {
    event: {
        log: EventLog;
        block: Block;
        args: any;
    };
    context: EventContext;
}

// Helper function untuk record daily snapshot dengan error handling yang lebih baik
async function recordDailySnapshot(
    vaultAddress: string,
    timestamp: number,
    context: EventContext
) {
    const { db, client } = context;

    const day = 86400; // 24 jam dalam detik
    const snapshotTimestamp = Math.floor(timestamp / day) * day;
    const snapshotId = `${vaultAddress.toLowerCase()}-${snapshotTimestamp}`;

    try {
        // Validasi input
        if (!vaultAddress || !timestamp || timestamp <= 0) {
            console.error('Invalid parameters for snapshot:', { vaultAddress, timestamp });
            return;
        }

        console.log(`Recording snapshot for ${vaultAddress} at ${new Date(timestamp * 1000).toISOString()}`);

        // Ambil data dari kontrak dengan retry mechanism
        let totalAssets: bigint;
        let totalShares: bigint;

        try {
            totalAssets = await client.readContract({
                abi: BoringVaultAbi,
                address: vaultAddress as `0x${string}`,
                functionName: "totalAssets",
            });

            totalShares = await client.readContract({
                abi: BoringVaultAbi,
                address: vaultAddress as `0x${string}`,
                functionName: "totalShares",
            });
        } catch (contractError) {
            console.error(`Contract read error for ${vaultAddress}:`, contractError);
            // Gunakan nilai default jika kontrak tidak bisa dibaca
            totalAssets = 0n;
            totalShares = 0n;
        }

        // Cek apakah snapshot sudah ada
        const existingSnapshot = await db.VaultSnapshot.findUnique({
            id: snapshotId
        });

        // Upsert snapshot
        await context.db.insert
        // const result = await db.VaultSnapshot.upsert({
        //     id: snapshotId,
        //     create: {
        //         vaultAddress: vaultAddress.toLowerCase(),
        //         timestamp: snapshotTimestamp,
        //         totalAssets,
        //         totalShares,
        //         rewardRate: 0n, // Default reward rate
        //     },
        //     update: {
        //         totalAssets,
        //         totalShares,
        //         // Update timestamp jika ada perubahan
        //         timestamp: snapshotTimestamp,
        //     },
        // });

        // console.log(`Snapshot recorded successfully:`, result);

    } catch (error) {
        console.error(`Error recording snapshot for ${vaultAddress}:`, error);
        // Log detail error untuk debugging
        if (error instanceof Error) {
            console.error(`Error message: ${error.message}`);
            console.error(`Error stack: ${error.stack}`);
        }
    }
}

// Handler untuk Deposit events dengan logging yang lebih baik
ponder.on("BoringVaultUSDC:Deposit", async ({ event, context }) => {
    console.log('Processing USDC Deposit event:', event.log.address);
    const vaultAddress = event.log.address;
    const timestamp = Number(event.block.timestamp);

    await context.db.insert(VaultSnapshot).values({
        id: event.transaction.hash,
        vaultAddress: vaultAddress.toLowerCase(),
        timestamp: timestamp,
        totalAssets: 0n,
        totalShares: 0n,
        rewardRate: 0n,
    });

    // await recordDailySnapshot(vaultAddress, timestamp, context);
});

// ponder.on("BoringVaultUSDT:Deposit", async ({ event, context }: any) => {
//     console.log('Processing USDT Deposit event:', event.log.transactionHash);
//     const vaultAddress = event.log.address;
//     const timestamp = Number(event.block.timestamp);

//     await recordDailySnapshot(vaultAddress, timestamp, context);
// });

// ponder.on("BoringVaultVLTN:Deposit", async ({ event, context }: any) => {
//     console.log('Processing VLTN Deposit event:', event.log.transactionHash);
//     const vaultAddress = event.log.address;
//     const timestamp = Number(event.block.timestamp);

//     await recordDailySnapshot(vaultAddress, timestamp, context);
// });

// Handler untuk Withdraw events
ponder.on("BoringVaultUSDC:Withdraw", async ({ event, context }: any) => {
    console.log('Processing USDC Withdraw event:', event.log.transactionHash);
    const vaultAddress = event.log.address;
    const timestamp = Number(event.block.timestamp);

    await recordDailySnapshot(vaultAddress, timestamp, context);
});

// ponder.on("BoringVaultUSDT:Withdraw", async ({ event, context }: any) => {
//     console.log('Processing USDT Withdraw event:', event.log.transactionHash);
//     const vaultAddress = event.log.address;
//     const timestamp = Number(event.block.timestamp);

//     await recordDailySnapshot(vaultAddress, timestamp, context);
// });

// ponder.on("BoringVaultVLTN:Withdraw", async ({ event, context }: any) => {
//     console.log('Processing VLTN Withdraw event:', event.log.transactionHash);
//     const vaultAddress = event.log.address;
//     const timestamp = Number(event.block.timestamp);

//     await recordDailySnapshot(vaultAddress, timestamp, context);
// });
