<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-salesforce</h1>
</div>

Query, create, update, or delete Salesforce records. This package is Prismatic's Salesforce connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Salesforce

To install the Salesforce connector, run:

```bash
npm install @prismatic-io/components-salesforce
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import salesforce from "@prismatic-io/components-salesforce";

// Inside a flow's onExecution
const result = await salesforce.actions.<actionKey>({
  connection: context.configVars["Salesforce Connection"],
  // ...the action's other inputs
});
```

Please see the [Salesforce connector documentation](https://prismatic.io/docs/components/salesforce/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
