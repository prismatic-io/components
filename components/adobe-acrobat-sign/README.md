<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-adobe-acrobat-sign</h1>
</div>

This package is Prismatic's Adobe Acrobat Sign connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Adobe Acrobat Sign

To install the Adobe Acrobat Sign connector, run:

```bash
npm install @prismatic-io/components-adobe-acrobat-sign
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import adobeAcrobatSign from "@prismatic-io/components-adobe-acrobat-sign";

// Inside a flow's onExecution
const result = await adobeAcrobatSign.actions.<actionKey>({
  connection: context.configVars["Adobe Acrobat Sign Connection"],
  // ...the action's other inputs
});
```

Please see the [Adobe Acrobat Sign connector documentation](https://prismatic.io/docs/components/adobe-acrobat-sign/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
