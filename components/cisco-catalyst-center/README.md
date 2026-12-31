<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-cisco-catalyst-center</h1>
</div>

Cisco Catalyst Center is Cisco's network controller and management dashboard for campus and branch networks, with an Intent API for automating device inventory, sites, tags, configuration templates and assurance. This package is Prismatic's Cisco Catalyst Center connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Cisco Catalyst Center

To install the Cisco Catalyst Center connector, run:

```bash
npm install @prismatic-io/components-cisco-catalyst-center
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import ciscoCatalystCenter from "@prismatic-io/components-cisco-catalyst-center";

// Inside a flow's onExecution
const result = await ciscoCatalystCenter.actions.<actionKey>({
  connection: context.configVars["Cisco Catalyst Center Connection"],
  // ...the action's other inputs
});
```

Please see the [Cisco Catalyst Center connector documentation](https://prismatic.io/docs/components/cisco-catalyst-center/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
