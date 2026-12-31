<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-servicetitan</h1>
</div>

Manage jobs, customers, invoices, and technicians in ServiceTitan. This package is Prismatic's ServiceTitan connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ServiceTitan

To install the ServiceTitan connector, run:

```bash
npm install @prismatic-io/components-servicetitan
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import servicetitan from "@prismatic-io/components-servicetitan";

// Inside a flow's onExecution
const result = await servicetitan.actions.<actionKey>({
  connection: context.configVars["ServiceTitan Connection"],
  // ...the action's other inputs
});
```

Please see the [ServiceTitan connector documentation](https://prismatic.io/docs/components/servicetitan/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
