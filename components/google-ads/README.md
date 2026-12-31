<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-ads</h1>
</div>

Manage campaigns, conversions, customers, and local services in Google Ads. This package is Prismatic's Google Ads connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Ads

To install the Google Ads connector, run:

```bash
npm install @prismatic-io/components-google-ads
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleAds from "@prismatic-io/components-google-ads";

// Inside a flow's onExecution
const result = await googleAds.actions.<actionKey>({
  connection: context.configVars["Google Ads Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Ads connector documentation](https://prismatic.io/docs/components/google-ads/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
