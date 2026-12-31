<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-tableau</h1>
</div>

Manage projects and workbooks in your Tableau site. This package is Prismatic's Tableau connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Tableau

To install the Tableau connector, run:

```bash
npm install @prismatic-io/components-tableau
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import tableau from "@prismatic-io/components-tableau";

// Inside a flow's onExecution
const result = await tableau.actions.<actionKey>({
  connection: context.configVars["Tableau Connection"],
  // ...the action's other inputs
});
```

Please see the [Tableau connector documentation](https://prismatic.io/docs/components/tableau/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
