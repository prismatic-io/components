<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-teamviewer</h1>
</div>

Connect to TeamViewer to automate your remote support tasks. This package is Prismatic's TeamViewer connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using TeamViewer

To install the TeamViewer connector, run:

```bash
npm install @prismatic-io/components-teamviewer
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import teamviewer from "@prismatic-io/components-teamviewer";

// Inside a flow's onExecution
const result = await teamviewer.actions.<actionKey>({
  connection: context.configVars["TeamViewer Connection"],
  // ...the action's other inputs
});
```

Please see the [TeamViewer connector documentation](https://prismatic.io/docs/components/teamviewer/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
