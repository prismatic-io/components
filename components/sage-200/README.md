<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sage-200</h1>
</div>

Sage 200 is an online business management solution designed to help businesses manage their finances, customers, and business insight in one solution. This package is Prismatic's Sage 200 connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Sage 200

To install the Sage 200 connector, run:

```bash
npm install @prismatic-io/components-sage-200
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sage200 from "@prismatic-io/components-sage-200";

// Inside a flow's onExecution
const result = await sage200.actions.<actionKey>({
  connection: context.configVars["Sage 200 Connection"],
  // ...the action's other inputs
});
```

Please see the [Sage 200 connector documentation](https://prismatic.io/docs/components/sage-200/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
