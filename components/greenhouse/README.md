<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-greenhouse</h1>
</div>

Manage candidates, applications, and job postings in Greenhouse. This package is Prismatic's Greenhouse connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Greenhouse

To install the Greenhouse connector, run:

```bash
npm install @prismatic-io/components-greenhouse
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import greenhouse from "@prismatic-io/components-greenhouse";

// Inside a flow's onExecution
const result = await greenhouse.actions.<actionKey>({
  connection: context.configVars["Greenhouse Connection"],
  // ...the action's other inputs
});
```

Please see the [Greenhouse connector documentation](https://prismatic.io/docs/components/greenhouse/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
