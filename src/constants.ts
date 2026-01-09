/**
 * Vault Balance SDK - Constants
 * Network configurations and default values
 */

import type { CoinDecimals, NetworkEnv } from "./types";

/** Default RPC URLs by network */
export const RPC_URLS: Record<NetworkEnv, string> = {
  mainnet: "https://fullnode.mainnet.sui.io:443",
  testnet: "https://fullnode.testnet.sui.io:443",
};

/** Default Vault/Bag IDs by network */
export const VAULT_IDS: Record<NetworkEnv, string> = {
  mainnet: "0x045806b7e304e8ea691c0f575faa6ba8296fbddc249ad290c44745e3e433d7a8",
  testnet: "0x7bc2d3ce12315d0a7653d2dd844a954fbcb0f02d6a10132165ccb8b5f8581f5c",
};

/** Package IDs by network */
export const PACKAGE_IDS: Record<NetworkEnv, string> = {
  mainnet: "0xd683b30a655b25c49184002a4668e0f603e862598e9d57ae2ffbfdc8507155df",
  testnet: "0x586afd26578f6700409cd7e9a5bc59428f762c122a6076cfa220e5799fbb03e6",
};

/** Default coin decimals */
export const DEFAULT_COIN_DECIMALS: CoinDecimals = {
  BLUB: 2,
  WAL: 9,
  DEEP: 6,
  SUI: 9,
};

/** Default pagination limit */
export const DEFAULT_PAGE_LIMIT = 50;
