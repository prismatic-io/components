<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-canny</h1>
</div>

Interact with the Canny API to manage feedback boards, posts, votes, comments, and users. This package is Prismatic's Canny connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Canny

To install the Canny connector, run:

```bash
npm install @prismatic-io/components-canny
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import canny from "@prismatic-io/components-canny";

// Inside a flow's onExecution
const result = await canny.actions.<actionKey>({
  connection: context.configVars["Canny Connection"],
  // ...the action's other inputs
});
```

Please see the [Canny connector documentation](https://prismatic.io/docs/components/canny/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
