<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-notion</h1>
</div>

Manage Notion pages, databases, and users. This package is Prismatic's Notion connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Notion

To install the Notion connector, run:

```bash
npm install @prismatic-io/components-notion
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import notion from "@prismatic-io/components-notion";

// Inside a flow's onExecution
const result = await notion.actions.<actionKey>({
  connection: context.configVars["Notion Connection"],
  // ...the action's other inputs
});
```

Please see the [Notion connector documentation](https://prismatic.io/docs/components/notion/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
