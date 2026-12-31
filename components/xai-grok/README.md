<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-xai-grok</h1>
</div>

xAI Grok is an AI-powered component that provides advanced chat and image generation capabilities. This package is Prismatic's xAI Grok connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using xAI Grok

To install the xAI Grok connector, run:

```bash
npm install @prismatic-io/components-xai-grok
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import xaiGrok from "@prismatic-io/components-xai-grok";

// Inside a flow's onExecution
const result = await xaiGrok.actions.<actionKey>({
  connection: context.configVars["xAI Grok Connection"],
  // ...the action's other inputs
});
```

Please see the [xAI Grok connector documentation](https://prismatic.io/docs/components/xai-grok/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
