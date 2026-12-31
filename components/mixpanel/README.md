<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-mixpanel</h1>
</div>

Manage events, profiles, and analytics data in Mixpanel. This package is Prismatic's Mixpanel connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Mixpanel

To install the Mixpanel connector, run:

```bash
npm install @prismatic-io/components-mixpanel
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import mixpanel from "@prismatic-io/components-mixpanel";

// Inside a flow's onExecution
const result = await mixpanel.actions.<actionKey>({
  connection: context.configVars["Mixpanel Connection"],
  // ...the action's other inputs
});
```

Please see the [Mixpanel connector documentation](https://prismatic.io/docs/components/mixpanel/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
