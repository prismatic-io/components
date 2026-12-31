<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-segment</h1>
</div>

Segment is a customer data platform (CDP) service that simplifies collecting and using data from users of your digital properties (websites, apps, etc.) Use the Segment component to manage your Sources, Warehouses, and Destinations. This package is Prismatic's Segment connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Segment

To install the Segment connector, run:

```bash
npm install @prismatic-io/components-segment
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import segment from "@prismatic-io/components-segment";

// Inside a flow's onExecution
const result = await segment.actions.<actionKey>({
  connection: context.configVars["Segment Connection"],
  // ...the action's other inputs
});
```

Please see the [Segment connector documentation](https://prismatic.io/docs/components/segment/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
