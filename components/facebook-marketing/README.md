<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-facebook-marketing</h1>
</div>

Interact with ads and adsets in your Meta Ads account. This package is Prismatic's Meta Ads connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Meta Ads

To install the Meta Ads connector, run:

```bash
npm install @prismatic-io/components-facebook-marketing
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import facebookMarketing from "@prismatic-io/components-facebook-marketing";

// Inside a flow's onExecution
const result = await facebookMarketing.actions.<actionKey>({
  connection: context.configVars["Meta Ads Connection"],
  // ...the action's other inputs
});
```

Please see the [Meta Ads connector documentation](https://prismatic.io/docs/components/facebook-marketing/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
