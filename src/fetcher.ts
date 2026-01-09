/**
 * Vault Balance SDK - Core Fetcher
 * Pure async functions for fetching vault balances
 */

import { SuiClient } from "@mysten/sui/client";
import type { Balance, CoinDecimals, FetchBalancesOptions } from "./types";
import { DEFAULT_COIN_DECIMALS, DEFAULT_PAGE_LIMIT } from "./constants";

/**
 * Extract coin symbol from full type string
 * @example "0x...::BLUB::BLUB" → "BLUB"
 */
export function extractCoinSymbol(type: string): string {
  const parts = type.split("::");
  return parts[parts.length - 1] || "UNKNOWN";
}

/**
 * Get decimals for a coin type
 */
export function getCoinDecimals(
  symbol: string,
  customDecimals?: Partial<CoinDecimals>
): number {
  const merged = { ...DEFAULT_COIN_DECIMALS, ...customDecimals };

  // Check exact match
  if (symbol in merged) {
    return merged[symbol] as number;
  }

  // Check partial match
  for (const [key, decimals] of Object.entries(merged)) {
    if (symbol.includes(key)) {
      return decimals as number;
    }
  }

  return 0; // Default: no decimals
}

/**
 * Format raw value with decimals
 */
export function formatValue(rawValue: bigint, decimals: number): string {
  if (decimals === 0) {
    return rawValue.toString();
  }

  const divisor = BigInt(10 ** decimals);
  const integerPart = rawValue / divisor;
  const fractionalPart = rawValue % divisor;

  if (fractionalPart === BigInt(0)) {
    return integerPart.toString();
  }

  const fractionalStr = fractionalPart.toString().padStart(decimals, "0");
  const trimmedFractional = fractionalStr.replace(/0+$/, "");

  return `${integerPart}.${trimmedFractional}`;
}

/**
 * Fetch all balances from a vault/bag
 * Pure async function - no React dependencies
 */
export async function fetchBalances(
  client: SuiClient,
  bagId: string,
  options: FetchBalancesOptions = {},
  customDecimals?: Partial<CoinDecimals>
): Promise<Balance[]> {
  const { pageLimit = DEFAULT_PAGE_LIMIT } = options;
  const balances: Balance[] = [];

  let cursor: string | null = null;

  while (true) {
    const fieldsResp = await client.getDynamicFields({
      parentId: bagId,
      cursor: cursor ?? undefined,
      limit: pageLimit,
    });

    cursor = fieldsResp.nextCursor ?? null;
    const fieldIds = fieldsResp.data.map((x) => x.objectId);

    if (fieldIds.length === 0) break;

    const objectResps = await client.multiGetObjects({
      ids: fieldIds,
      options: { showContent: true, showType: true },
    });

    for (const item of objectResps) {
      if (!item.data) continue;

      const content = item.data.content;
      if (!content || content.dataType !== "moveObject") continue;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const fields = (content as any).fields;
      if (!fields?.name?.fields?.name || fields?.value === undefined) continue;

      const type: string = fields.name.fields.name;
      const symbol = extractCoinSymbol(type);
      const decimals = getCoinDecimals(symbol, customDecimals);
      const rawValue = BigInt(fields.value);
      const value = formatValue(rawValue, decimals);

      balances.push({
        type,
        symbol,
        rawValue,
        value,
        decimals,
      });
    }

    if (!cursor) break;
  }

  return balances;
}
