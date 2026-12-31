<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-stripe</h1>
</div>

Manage payments, customers, subscriptions, and other objects in the connected Stripe account. This package is Prismatic's Stripe connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Stripe

To install the Stripe connector, run:

```bash
npm install @prismatic-io/components-stripe
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import stripe from "@prismatic-io/components-stripe";

// Inside a flow's onExecution
const result = await stripe.actions.<actionKey>({
  connection: context.configVars["Stripe Connection"],
  // ...the action's other inputs
});
```

Please see the [Stripe connector documentation](https://prismatic.io/docs/components/stripe/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
