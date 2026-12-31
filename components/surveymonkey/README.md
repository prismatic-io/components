<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-surveymonkey</h1>
</div>

Manage surveys, collectors, responses, contacts, and webhooks in SurveyMonkey. This package is Prismatic's SurveyMonkey connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SurveyMonkey

To install the SurveyMonkey connector, run:

```bash
npm install @prismatic-io/components-surveymonkey
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import surveymonkey from "@prismatic-io/components-surveymonkey";

// Inside a flow's onExecution
const result = await surveymonkey.actions.<actionKey>({
  connection: context.configVars["SurveyMonkey Connection"],
  // ...the action's other inputs
});
```

Please see the [SurveyMonkey connector documentation](https://prismatic.io/docs/components/surveymonkey/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
