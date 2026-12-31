<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sendgrid</h1>
</div>

Manage email delivery and contacts in SendGrid. This package is Prismatic's SendGrid connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SendGrid

To install the SendGrid connector, run:

```bash
npm install @prismatic-io/components-sendgrid
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sendgrid from "@prismatic-io/components-sendgrid";

// Inside a flow's onExecution
const result = await sendgrid.actions.<actionKey>({
  connection: context.configVars["SendGrid Connection"],
  // ...the action's other inputs
});
```

Please see the [SendGrid connector documentation](https://prismatic.io/docs/components/sendgrid/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
