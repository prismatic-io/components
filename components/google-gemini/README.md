<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-gemini</h1>
</div>

Interact with Google Gemini AI models to generate text, images, videos, and manage chat conversations. This package is Prismatic's Google Gemini connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Gemini

To install the Google Gemini connector, run:

```bash
npm install @prismatic-io/components-google-gemini
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleGemini from "@prismatic-io/components-google-gemini";

// Inside a flow's onExecution
const result = await googleGemini.actions.<actionKey>({
  connection: context.configVars["Google Gemini Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Gemini connector documentation](https://prismatic.io/docs/components/google-gemini/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
