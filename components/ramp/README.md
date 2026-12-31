<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ramp</h1>
</div>

Ramp is a spend management platform focused on automating accounts payable and procurement processes. Use the Ramp component to manage transactions related to vendors, bills, reimbursements and more. This package is Prismatic's Ramp connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Ramp

To install the Ramp connector, run:

```bash
npm install @prismatic-io/components-ramp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import ramp from "@prismatic-io/components-ramp";

// Inside a flow's onExecution
const result = await ramp.actions.<actionKey>({
  connection: context.configVars["Ramp Connection"],
  // ...the action's other inputs
});
```

Please see the [Ramp connector documentation](https://prismatic.io/docs/components/ramp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
