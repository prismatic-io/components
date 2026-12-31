<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-postmark</h1>
</div>

Send transactional emails and manage delivery settings in Postmark. This package is Prismatic's Postmark connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Postmark

To install the Postmark connector, run:

```bash
npm install @prismatic-io/components-postmark
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import postmark from "@prismatic-io/components-postmark";

// Inside a flow's onExecution
const result = await postmark.actions.<actionKey>({
  connection: context.configVars["Postmark Connection"],
  // ...the action's other inputs
});
```

Please see the [Postmark connector documentation](https://prismatic.io/docs/components/postmark/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
