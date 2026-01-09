# Vault Balance SDK

Standalone SDK for querying BLUB vault balances on Sui blockchain.

## Installation

```bash
cd vault-balance-sdk
npm install
```

## Quick Start

### CLI Usage

```bash
# Fetch mainnet balances
npx tsx src/cli.ts

# Fetch testnet balances
npx tsx src/cli.ts --network testnet

# Get simple key-value map
npx tsx src/cli.ts --map

# Compact JSON output
npx tsx src/cli.ts --compact
```

### Programmatic Usage

```typescript
import { VaultBalanceSDK, quickFetchBalances } from "./src";

// Method 1: Quick one-liner
const json = await quickFetchBalances("mainnet");
console.log(JSON.stringify(json, null, 2));

// Method 2: Using SDK class
const sdk = new VaultBalanceSDK({ network: "mainnet" });

// Get full JSON response
const balances = await sdk.getBalancesJSON();
console.log(balances);

// Get simple map { BLUB: "1234", WAL: "5678" }
const map = await sdk.getBalancesMap();
console.log(map);

// Get specific balance
const blub = await sdk.getBalanceBySymbol("BLUB");
console.log(`BLUB Balance: ${blub?.value}`);

// Get as JSON string
const jsonString = await sdk.getBalancesJSONString();
console.log(jsonString);
```

## API Reference

### `VaultBalanceSDK`

Main SDK class.

```typescript
const sdk = new VaultBalanceSDK({
  network?: "mainnet" | "testnet",  // Default: "mainnet"
  rpcUrl?: string,                   // Custom RPC URL
  bagId?: string,                    // Custom vault/bag ID
  coinDecimals?: {                   // Custom decimals
    BLUB?: number,
    WAL?: number,
    DEEP?: number,
    // ... more
  }
});
```

#### Methods

| Method                       | Returns                  | Description                          |
| ---------------------------- | ------------------------ | ------------------------------------ |
| `getBalances()`              | `Balance[]`              | Array of balance objects             |
| `getBalancesResponse()`      | `BalancesResponse`       | Full response with metadata          |
| `getBalancesJSON()`          | `BalancesJSON`           | JSON-safe response (BigInt → string) |
| `getBalancesJSONString()`    | `string`                 | JSON string output                   |
| `getBalancesMap()`           | `Record<string, string>` | Simple `{ symbol: value }` map       |
| `getBalanceBySymbol(symbol)` | `Balance \| null`        | Get specific coin balance            |

### Response Types

#### `BalancesJSON`

```typescript
{
  "success": true,
  "data": {
    "bagId": "0x045806b7e304e8ea691c0f575faa6ba8296fbddc249ad290c44745e3e433d7a8",
    "network": "mainnet",
    "timestamp": "2024-01-09T12:00:00.000Z",
    "count": 3,
    "balances": [
      {
        "type": "0x...::BLUB::BLUB",
        "symbol": "BLUB",
        "rawValue": "123456",
        "value": "1234.56",
        "decimals": 2
      }
    ]
  },
  "error": null
}
```

#### Simple Map

```typescript
{
  "BLUB": "1234",
  "WAL": "5678",
  "DEEP": "9012"
}
```

## Configuration

### Network Constants

| Network | Vault ID                                                             |
| ------- | -------------------------------------------------------------------- |
| mainnet | `0x045806b7e304e8ea691c0f575faa6ba8296fbddc249ad290c44745e3e433d7a8` |
| testnet | `0x7bc2d3ce12315d0a7653d2dd844a954fbcb0f02d6a10132165ccb8b5f8581f5c` |

### Coin Decimals

| Coin | Decimals |
| ---- | -------- |
| BLUB | 2        |
| WAL  | 9        |
| DEEP | 6        |
| SUI  | 9        |

## Building

```bash
npm run build
```

## License

MIT
# blub-stake-monitor
