<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-pipedrive</h1>
</div>

Manage leads, companies, activities, and more on the Pipedrive platform. This package is Prismatic's Pipedrive connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Pipedrive

To install the Pipedrive connector, run:

```bash
npm install @prismatic-io/components-pipedrive
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import pipedrive from "@prismatic-io/components-pipedrive";

// Inside a flow's onExecution
const result = await pipedrive.actions.<actionKey>({
  connection: context.configVars["Pipedrive Connection"],
  // ...the action's other inputs
});
```

Please see the [Pipedrive connector documentation](https://prismatic.io/docs/components/pipedrive/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
