<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-openai</h1>
</div>

Interact with OpenAI's models and build AI Agents. This package is Prismatic's OpenAI connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using OpenAI

To install the OpenAI connector, run:

```bash
npm install @prismatic-io/components-openai
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import openai from "@prismatic-io/components-openai";

// Inside a flow's onExecution
const result = await openai.actions.<actionKey>({
  connection: context.configVars["OpenAI Connection"],
  // ...the action's other inputs
});
```

Please see the [OpenAI connector documentation](https://prismatic.io/docs/components/openai/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
