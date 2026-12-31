<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-smtp</h1>
</div>

Send emails through an SMTP server. This package is Prismatic's SMTP connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SMTP

To install the SMTP connector, run:

```bash
npm install @prismatic-io/components-smtp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import smtp from "@prismatic-io/components-smtp";

// Inside a flow's onExecution
const result = await smtp.actions.<actionKey>({
  connection: context.configVars["SMTP Connection"],
  // ...the action's other inputs
});
```

Please see the [SMTP connector documentation](https://prismatic.io/docs/components/smtp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
