<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-deepseek</h1>
</div>

Generate chat completions and manage models with DeepSeek AI. This package is Prismatic's DeepSeek connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using DeepSeek

To install the DeepSeek connector, run:

```bash
npm install @prismatic-io/components-deepseek
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import deepseek from "@prismatic-io/components-deepseek";

// Inside a flow's onExecution
const result = await deepseek.actions.<actionKey>({
  connection: context.configVars["DeepSeek Connection"],
  // ...the action's other inputs
});
```

Please see the [DeepSeek connector documentation](https://prismatic.io/docs/components/deepseek/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
