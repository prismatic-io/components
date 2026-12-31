<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-bing-ads</h1>
</div>

Manage Microsoft Advertising campaigns, ad groups, keywords, audiences, and customer accounts. This package is Prismatic's Microsoft Advertising connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Advertising

To install the Microsoft Advertising connector, run:

```bash
npm install @prismatic-io/components-ms-bing-ads
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msBingAds from "@prismatic-io/components-ms-bing-ads";

// Inside a flow's onExecution
const result = await msBingAds.actions.<actionKey>({
  connection: context.configVars["Microsoft Advertising Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Advertising connector documentation](https://prismatic.io/docs/components/ms-bing-ads/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
