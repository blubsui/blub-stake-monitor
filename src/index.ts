/**
 * Vault Balance SDK
 * Standalone SDK for querying BLUB vault balances on Sui blockchain
 *
 * @example
 * ```typescript
 * import { VaultBalanceSDK, quickFetchBalances } from 'vault-balance-sdk';
 *
 * // Method 1: Using the SDK class
 * const sdk = new VaultBalanceSDK({ network: 'mainnet' });
 * const balances = await sdk.getBalancesJSON();
 * console.log(JSON.stringify(balances, null, 2));
 *
 * // Method 2: Quick one-liner
 * const json = await quickFetchBalances('mainnet');
 * console.log(json);
 *
 * // Method 3: Get specific balance
 * const blubBalance = await sdk.getBalanceBySymbol('BLUB');
 * console.log(`BLUB: ${blubBalance?.value}`);
 *
 * // Method 4: Get as simple map
 * const map = await sdk.getBalancesMap();
 * console.log(map); // { BLUB: "1234", WAL: "5678", ... }
 * ```
 */

// Main SDK exports
export {
  VaultBalanceSDK,
  createVaultBalanceSDK,
  quickFetchBalances,
  quickFetchBalancesString,
} from "./client";

// Core functions (for advanced usage)
export {
  fetchBalances,
  extractCoinSymbol,
  getCoinDecimals,
  formatValue,
} from "./fetcher";

// Constants
export {
  RPC_URLS,
  VAULT_IDS,
  PACKAGE_IDS,
  DEFAULT_COIN_DECIMALS,
  DEFAULT_PAGE_LIMIT,
} from "./constants";

// Types
export type {
  NetworkEnv,
  CoinDecimals,
  Balance,
  BalancesResponse,
  BalancesJSON,
  VaultBalanceSDKConfig,
  FetchBalancesOptions,
} from "./types";
