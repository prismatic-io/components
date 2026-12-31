<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-yoti-sign</h1>
</div>

Yoti Sign is a digital identity and e-signature solution that allows users to verify their identity and sign documents electronically and securely. This package is Prismatic's Yoti Sign connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Yoti Sign

To install the Yoti Sign connector, run:

```bash
npm install @prismatic-io/components-yoti-sign
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import yotiSign from "@prismatic-io/components-yoti-sign";

// Inside a flow's onExecution
const result = await yotiSign.actions.<actionKey>({
  connection: context.configVars["Yoti Sign Connection"],
  // ...the action's other inputs
});
```

Please see the [Yoti Sign connector documentation](https://prismatic.io/docs/components/yoti-sign/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
