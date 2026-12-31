<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-confluence</h1>
</div>

Confluence is an open and shared workspace platform provided by Atlassian. Use the Confluence component to manage spaces, pages, and content properties. This package is Prismatic's Confluence connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Confluence

To install the Confluence connector, run:

```bash
npm install @prismatic-io/components-confluence
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import confluence from "@prismatic-io/components-confluence";

// Inside a flow's onExecution
const result = await confluence.actions.<actionKey>({
  connection: context.configVars["Confluence Connection"],
  // ...the action's other inputs
});
```

Please see the [Confluence connector documentation](https://prismatic.io/docs/components/confluence/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
