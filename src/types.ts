/**
 * Vault Balance SDK - Types
 * Standalone SDK for querying BLUB vault balances
 */

/** Supported network environments */
export type NetworkEnv = "mainnet" | "testnet";

/** Coin decimal configuration */
export interface CoinDecimals {
  BLUB: number;
  WAL: number;
  DEEP: number;
  SUI: number;
  [key: string]: number;
}

/** Individual balance entry */
export interface Balance {
  /** Full coin type string (e.g., "0x...::BLUB::BLUB") */
  type: string;
  /** Coin symbol extracted from type */
  symbol: string;
  /** Raw value (without decimal adjustment) */
  rawValue: bigint;
  /** Formatted value (with decimal adjustment) */
  value: string;
  /** Decimal places used */
  decimals: number;
}

/** Response from balance query */
export interface BalancesResponse {
  /** Vault/Bag ID queried */
  bagId: string;
  /** Network environment */
  network: NetworkEnv;
  /** Timestamp of query */
  timestamp: string;
  /** Total number of balances */
  count: number;
  /** Array of balance entries */
  balances: Balance[];
}

/** JSON export format */
export interface BalancesJSON {
  success: boolean;
  data: BalancesResponse | null;
  error: string | null;
}

/** SDK configuration options */
export interface VaultBalanceSDKConfig {
  /** Network environment (mainnet/testnet) */
  network?: NetworkEnv;
  /** Custom RPC URL (overrides network default) */
  rpcUrl?: string;
  /** Custom vault/bag ID (overrides network default) */
  bagId?: string;
  /** Custom coin decimals configuration */
  coinDecimals?: Partial<CoinDecimals>;
}

/** Fetch options for balance queries */
export interface FetchBalancesOptions {
  /** Custom bag ID to query */
  bagId?: string;
  /** Page limit for pagination (default: 50) */
  pageLimit?: number;
  /** Include raw values in response */
  includeRaw?: boolean;
}
