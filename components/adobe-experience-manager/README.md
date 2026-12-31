<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-adobe-experience-manager</h1>
</div>

Read content fragments, assets, and published pages from Adobe Experience Manager as a Cloud Service, and detect content changes. This package is Prismatic's Adobe Experience Manager connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Adobe Experience Manager

To install the Adobe Experience Manager connector, run:

```bash
npm install @prismatic-io/components-adobe-experience-manager
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import adobeExperienceManager from "@prismatic-io/components-adobe-experience-manager";

// Inside a flow's onExecution
const result = await adobeExperienceManager.actions.<actionKey>({
  connection: context.configVars["Adobe Experience Manager Connection"],
  // ...the action's other inputs
});
```

Please see the [Adobe Experience Manager connector documentation](https://prismatic.io/docs/components/adobe-experience-manager/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
