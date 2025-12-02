# Base Account Connection Issue - Minimal Reproducible Example

This is a minimal reproducible example demonstrating the Base Account connection issue in AppKit v1.8.13.

## Issue

The current implementation in `@reown/appkit-utils/src/ethers/BaseProvider.ts` uses deprecated parameters when initializing the Base Account SDK:

- `appChainIds` - No longer supported in `@base-org/account` v2.4.0
- `preference.options` - No longer supported in `@base-org/account` v2.4.0

According to the [official Base Account documentation](https://docs.base.org/base-account/quickstart/web), the SDK should only accept `appName` and `appLogoUrl`.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Steps to Reproduce

1. Click "Connect with Base Account" button
2. Observe connection failure or deprecated API usage in console
3. Click "Check SDK Configuration" to see the current vs expected code

## Expected Behavior

Connection should succeed using the simplified SDK configuration and the new `wallet_connect` authentication method.

## Actual Behavior

Connection fails or uses deprecated API parameters that may not work correctly with Base Account SDK v2.4.0.

## Environment

- @reown/appkit: 1.8.13
- @reown/appkit-adapter-wagmi: 1.8.13
- @base-org/account: 2.4.0
- @wagmi/connectors: 5.11.2
- Node.js: 22.9.0
- Package Manager: npm 11.3.0

## References

- [Base Account Documentation](https://docs.base.org/base-account/quickstart/web)
- [Base Account SDK on npm](https://www.npmjs.com/package/@base-org/account)

