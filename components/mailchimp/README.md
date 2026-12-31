<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-mailchimp</h1>
</div>

Interact with email campaign lists and e-commerce resources. This package is Prismatic's Mailchimp connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Mailchimp

To install the Mailchimp connector, run:

```bash
npm install @prismatic-io/components-mailchimp
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import mailchimp from "@prismatic-io/components-mailchimp";

// Inside a flow's onExecution
const result = await mailchimp.actions.<actionKey>({
  connection: context.configVars["Mailchimp Connection"],
  // ...the action's other inputs
});
```

Please see the [Mailchimp connector documentation](https://prismatic.io/docs/components/mailchimp/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
