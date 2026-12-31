<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ms-outlook</h1>
</div>

Manage emails, calendar events, and subscriptions in Microsoft Outlook. This package is Prismatic's Microsoft Outlook connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Microsoft Outlook

To install the Microsoft Outlook connector, run:

```bash
npm install @prismatic-io/components-ms-outlook
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import msOutlook from "@prismatic-io/components-ms-outlook";

// Inside a flow's onExecution
const result = await msOutlook.actions.<actionKey>({
  connection: context.configVars["Microsoft Outlook Connection"],
  // ...the action's other inputs
});
```

Please see the [Microsoft Outlook connector documentation](https://prismatic.io/docs/components/ms-outlook/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
