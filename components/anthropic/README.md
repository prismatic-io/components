<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-anthropic</h1>
</div>

Generate chat responses and completions using Anthropic's Claude models. This package is Prismatic's Anthropic connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Anthropic

To install the Anthropic connector, run:

```bash
npm install @prismatic-io/components-anthropic
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import anthropic from "@prismatic-io/components-anthropic";

// Inside a flow's onExecution
const result = await anthropic.actions.<actionKey>({
  connection: context.configVars["Anthropic Connection"],
  // ...the action's other inputs
});
```

Please see the [Anthropic connector documentation](https://prismatic.io/docs/components/anthropic/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
