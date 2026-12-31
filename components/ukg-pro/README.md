<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ukg-pro</h1>
</div>

Manage employees, payroll, and talent onboarding in UKG Pro. This package is Prismatic's UKG Pro connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using UKG Pro

To install the UKG Pro connector, run:

```bash
npm install @prismatic-io/components-ukg-pro
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import ukgPro from "@prismatic-io/components-ukg-pro";

// Inside a flow's onExecution
const result = await ukgPro.actions.<actionKey>({
  connection: context.configVars["UKG Pro Connection"],
  // ...the action's other inputs
});
```

Please see the [UKG Pro connector documentation](https://prismatic.io/docs/components/ukg-pro/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
