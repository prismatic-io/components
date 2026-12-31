<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-servicedesk-plus</h1>
</div>

ServiceDesk Plus is a comprehensive service desk software that offers a suite of IT Service management, IT asset management, CBDM, and more. This package is Prismatic's ServiceDesk Plus connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using ServiceDesk Plus

To install the ServiceDesk Plus connector, run:

```bash
npm install @prismatic-io/components-servicedesk-plus
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import servicedeskPlus from "@prismatic-io/components-servicedesk-plus";

// Inside a flow's onExecution
const result = await servicedeskPlus.actions.<actionKey>({
  connection: context.configVars["ServiceDesk Plus Connection"],
  // ...the action's other inputs
});
```

Please see the [ServiceDesk Plus connector documentation](https://prismatic.io/docs/components/servicedesk-plus/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
