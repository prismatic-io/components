<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-odoo</h1>
</div>

Manage records in an Odoo database. This package is Prismatic's Odoo connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Odoo

To install the Odoo connector, run:

```bash
npm install @prismatic-io/components-odoo
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import odoo from "@prismatic-io/components-odoo";

// Inside a flow's onExecution
const result = await odoo.actions.<actionKey>({
  connection: context.configVars["Odoo Connection"],
  // ...the action's other inputs
});
```

Please see the [Odoo connector documentation](https://prismatic.io/docs/components/odoo/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
