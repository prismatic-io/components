<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-bamboohr</h1>
</div>

Manage employees and HR data in BambooHR. This package is Prismatic's BambooHR connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using BambooHR

To install the BambooHR connector, run:

```bash
npm install @prismatic-io/components-bamboohr
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import bamboohr from "@prismatic-io/components-bamboohr";

// Inside a flow's onExecution
const result = await bamboohr.actions.<actionKey>({
  connection: context.configVars["BambooHR Connection"],
  // ...the action's other inputs
});
```

Please see the [BambooHR connector documentation](https://prismatic.io/docs/components/bamboohr/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
