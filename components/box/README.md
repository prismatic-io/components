<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-box</h1>
</div>

Manage files stored in Box. This package is Prismatic's Box connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Box

To install the Box connector, run:

```bash
npm install @prismatic-io/components-box
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import box from "@prismatic-io/components-box";

// Inside a flow's onExecution
const result = await box.actions.<actionKey>({
  connection: context.configVars["Box Connection"],
  // ...the action's other inputs
});
```

Please see the [Box connector documentation](https://prismatic.io/docs/components/box/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
