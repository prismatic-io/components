<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-intercom</h1>
</div>

Manage companies, contacts and tags on the Intercom platform. This package is Prismatic's Intercom connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Intercom

To install the Intercom connector, run:

```bash
npm install @prismatic-io/components-intercom
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import intercom from "@prismatic-io/components-intercom";

// Inside a flow's onExecution
const result = await intercom.actions.<actionKey>({
  connection: context.configVars["Intercom Connection"],
  // ...the action's other inputs
});
```

Please see the [Intercom connector documentation](https://prismatic.io/docs/components/intercom/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
