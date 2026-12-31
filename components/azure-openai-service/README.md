<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-azure-openai-service</h1>
</div>

Generate completions and images using Azure OpenAI Service or OpenAI API. This package is Prismatic's Azure OpenAI Service connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Azure OpenAI Service

To install the Azure OpenAI Service connector, run:

```bash
npm install @prismatic-io/components-azure-openai-service
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import azureOpenaiService from "@prismatic-io/components-azure-openai-service";

// Inside a flow's onExecution
const result = await azureOpenaiService.actions.<actionKey>({
  connection: context.configVars["Azure OpenAI Service Connection"],
  // ...the action's other inputs
});
```

Please see the [Azure OpenAI Service connector documentation](https://prismatic.io/docs/components/azure-openai-service/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
