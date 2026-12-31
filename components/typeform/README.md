<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-typeform</h1>
</div>

Typeform is an online form builder that enables users to create interactive and engaging surveys, forms, and quizzes. This package is Prismatic's Typeform connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Typeform

To install the Typeform connector, run:

```bash
npm install @prismatic-io/components-typeform
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import typeform from "@prismatic-io/components-typeform";

// Inside a flow's onExecution
const result = await typeform.actions.<actionKey>({
  connection: context.configVars["Typeform Connection"],
  // ...the action's other inputs
});
```

Please see the [Typeform connector documentation](https://prismatic.io/docs/components/typeform/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
