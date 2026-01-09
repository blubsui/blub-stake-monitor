/**
 * Basic Usage Examples - Vault Balance SDK
 *
 * Run with: npx tsx examples/basic-usage.ts
 */

import {
  VaultBalanceSDK,
  quickFetchBalances,
  quickFetchBalancesString,
} from "../src";

async function main() {
  console.log("=== Vault Balance SDK Examples ===\n");

  // Example 1: Quick one-liner
  console.log("1. Quick fetch (one-liner):");
  const quick = await quickFetchBalances("mainnet");
  console.log(`   Success: ${quick.success}`);
  console.log(`   Balances: ${quick.data?.count}\n`);

  // Example 2: Using SDK class
  console.log("2. Using SDK class:");
  const sdk = new VaultBalanceSDK({ network: "mainnet" });
  const balances = await sdk.getBalances();
  for (const b of balances) {
    console.log(`   ${b.symbol}: ${b.value}`);
  }
  console.log("");

  // Example 3: Simple map
  console.log("3. Simple map format:");
  const map = await sdk.getBalancesMap();
  console.log(`   ${JSON.stringify(map)}\n`);

  // Example 4: Get specific balance
  console.log("4. Get specific balance (BLUB):");
  const blub = await sdk.getBalanceBySymbol("BLUB");
  if (blub) {
    console.log(`   Type: ${blub.type}`);
    console.log(`   Value: ${blub.value}`);
    console.log(`   Decimals: ${blub.decimals}\n`);
  }

  // Example 5: Full JSON response
  console.log("5. Full JSON response:");
  const json = await sdk.getBalancesJSON();
  console.log(`   Bag ID: ${json.data?.bagId}`);
  console.log(`   Network: ${json.data?.network}`);
  console.log(`   Timestamp: ${json.data?.timestamp}`);
  console.log(`   Count: ${json.data?.count}\n`);

  // Example 6: JSON string (for saving to file or API response)
  console.log("6. JSON string output:");
  const jsonStr = await quickFetchBalancesString("mainnet", false);
  console.log(`   ${jsonStr.substring(0, 100)}...`);
}

main().catch(console.error);
