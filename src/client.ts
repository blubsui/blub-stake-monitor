/**
 * Vault Balance SDK - Client
 * Main SDK client for querying vault balances
 */

import { SuiClient } from "@mysten/sui/client";
import type {
  Balance,
  BalancesJSON,
  BalancesResponse,
  CoinDecimals,
  FetchBalancesOptions,
  NetworkEnv,
  VaultBalanceSDKConfig,
} from "./types";
import { RPC_URLS, VAULT_IDS } from "./constants";
import { fetchBalances } from "./fetcher";

/**
 * VaultBalanceSDK - Standalone SDK for querying BLUB vault balances
 *
 * @example
 * ```typescript
 * // Quick usage
 * const sdk = new VaultBalanceSDK();
 * const balances = await sdk.getBalances();
 * console.log(balances);
 *
 * // Get as JSON
 * const json = await sdk.getBalancesJSON();
 * console.log(JSON.stringify(json, null, 2));
 * ```
 */
export class VaultBalanceSDK {
  private client: SuiClient;
  private network: NetworkEnv;
  private bagId: string;
  private customDecimals?: Partial<CoinDecimals>;

  constructor(config: VaultBalanceSDKConfig = {}) {
    const { network = "mainnet", rpcUrl, bagId, coinDecimals } = config;

    this.network = network;
    this.bagId = bagId || VAULT_IDS[network];
    this.customDecimals = coinDecimals;

    const url = rpcUrl || RPC_URLS[network];
    this.client = new SuiClient({ url });
  }

  /**
   * Get raw SuiClient instance
   */
  getClient(): SuiClient {
    return this.client;
  }

  /**
   * Get current network
   */
  getNetwork(): NetworkEnv {
    return this.network;
  }

  /**
   * Get current vault/bag ID
   */
  getBagId(): string {
    return this.bagId;
  }

  /**
   * Fetch balances as Balance[] array
   */
  async getBalances(options?: FetchBalancesOptions): Promise<Balance[]> {
    const bagId = options?.bagId || this.bagId;
    return fetchBalances(this.client, bagId, options, this.customDecimals);
  }

  /**
   * Fetch balances as structured response
   */
  async getBalancesResponse(
    options?: FetchBalancesOptions
  ): Promise<BalancesResponse> {
    const bagId = options?.bagId || this.bagId;
    const balances = await this.getBalances(options);

    return {
      bagId,
      network: this.network,
      timestamp: new Date().toISOString(),
      count: balances.length,
      balances,
    };
  }

  /**
   * Fetch balances as JSON-safe object
   * Converts BigInt to string for JSON serialization
   */
  async getBalancesJSON(options?: FetchBalancesOptions): Promise<BalancesJSON> {
    try {
      const response = await this.getBalancesResponse(options);

      // Convert BigInt to string for JSON serialization
      const safeBalances = response.balances.map((b) => ({
        ...b,
        rawValue: b.rawValue.toString(),
      }));

      return {
        success: true,
        data: {
          ...response,
          balances: safeBalances as unknown as Balance[],
        },
        error: null,
      };
    } catch (err) {
      return {
        success: false,
        data: null,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  /**
   * Fetch balances and return as JSON string
   */
  async getBalancesJSONString(
    options?: FetchBalancesOptions,
    pretty = true
  ): Promise<string> {
    const json = await this.getBalancesJSON(options);
    return pretty ? JSON.stringify(json, null, 2) : JSON.stringify(json);
  }

  /**
   * Get balance for a specific coin symbol
   */
  async getBalanceBySymbol(
    symbol: string,
    options?: FetchBalancesOptions
  ): Promise<Balance | null> {
    const balances = await this.getBalances(options);
    return (
      balances.find(
        (b) =>
          b.symbol.toLowerCase() === symbol.toLowerCase() ||
          b.type.toLowerCase().includes(symbol.toLowerCase())
      ) || null
    );
  }

  /**
   * Get balances as a simple key-value map
   * @returns Record<symbol, value>
   */
  async getBalancesMap(
    options?: FetchBalancesOptions
  ): Promise<Record<string, string>> {
    const balances = await this.getBalances(options);
    const map: Record<string, string> = {};
    for (const b of balances) {
      map[b.symbol] = b.value;
    }
    return map;
  }
}

/**
 * Create SDK instance - factory function
 */
export function createVaultBalanceSDK(
  config?: VaultBalanceSDKConfig
): VaultBalanceSDK {
  return new VaultBalanceSDK(config);
}

/**
 * Quick fetch - one-liner for simple queries
 */
export async function quickFetchBalances(
  network: NetworkEnv = "mainnet"
): Promise<BalancesJSON> {
  const sdk = new VaultBalanceSDK({ network });
  return sdk.getBalancesJSON();
}

/**
 * Quick fetch as string - one-liner for CLI/scripts
 */
export async function quickFetchBalancesString(
  network: NetworkEnv = "mainnet",
  pretty = true
): Promise<string> {
  const sdk = new VaultBalanceSDK({ network });
  return sdk.getBalancesJSONString(undefined, pretty);
}
