#!/usr/bin/env node
/**
 * Vault Balance SDK - CLI Tool
 * Quick command-line access to vault balances
 *
 * Usage:
 *   npx tsx src/cli.ts                    # Fetch mainnet balances
 *   npx tsx src/cli.ts --network testnet  # Fetch testnet balances
 *   npx tsx src/cli.ts --compact          # Compact JSON output
 *   npx tsx src/cli.ts --map              # Simple key-value output
 */

import { VaultBalanceSDK } from "./client";
import type { NetworkEnv } from "./types";

async function main() {
  const args = process.argv.slice(2);

  // Parse arguments
  let network: NetworkEnv = "mainnet";
  let compact = false;
  let mapMode = false;
  let bagId: string | undefined;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--network" || arg === "-n") {
      network = args[++i] as NetworkEnv;
    } else if (arg === "--compact" || arg === "-c") {
      compact = true;
    } else if (arg === "--map" || arg === "-m") {
      mapMode = true;
    } else if (arg === "--bag" || arg === "-b") {
      bagId = args[++i];
    } else if (arg === "--help" || arg === "-h") {
      printHelp();
      return;
    }
  }

  console.error(`\n[Vault Balance SDK] Fetching balances...`);
  console.error(`  Network: ${network}`);
  if (bagId) console.error(`  Bag ID: ${bagId}`);
  console.error("");

  try {
    const sdk = new VaultBalanceSDK({ network, bagId });

    if (mapMode) {
      const map = await sdk.getBalancesMap();
      console.log(JSON.stringify(map, null, compact ? 0 : 2));
    } else {
      const json = await sdk.getBalancesJSONString(undefined, !compact);
      console.log(json);
    }
  } catch (err) {
    console.error("Error:", err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

function printHelp() {
  console.log(`
Vault Balance SDK - CLI Tool

Usage:
  vault-balance [options]

Options:
  -n, --network <network>  Network to use (mainnet|testnet) [default: mainnet]
  -b, --bag <id>           Custom bag/vault ID to query
  -c, --compact            Output compact JSON (no indentation)
  -m, --map                Output simple key-value map instead of full response
  -h, --help               Show this help message

Examples:
  vault-balance                           # Fetch mainnet balances
  vault-balance -n testnet                # Fetch testnet balances
  vault-balance --map                     # Get simple { BLUB: "123", WAL: "456" } format
  vault-balance -c                        # Compact JSON output
  vault-balance -b 0x123...               # Query custom bag ID
`);
}

main();
