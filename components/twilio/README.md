<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-twilio</h1>
</div>

Send SMS messages through Twilio. This package is Prismatic's Twilio connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Twilio

To install the Twilio connector, run:

```bash
npm install @prismatic-io/components-twilio
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import twilio from "@prismatic-io/components-twilio";

// Inside a flow's onExecution
const result = await twilio.actions.<actionKey>({
  connection: context.configVars["Twilio Connection"],
  // ...the action's other inputs
});
```

Please see the [Twilio connector documentation](https://prismatic.io/docs/components/twilio/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
