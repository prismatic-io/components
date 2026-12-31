<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-sap-successfactors</h1>
</div>

SAP SuccessFactors is a human resources platform that provides cloud-based solutions to manage various HR functions such as business alignment, people performance, recruitment, and learning activities. This package is Prismatic's SAP SuccessFactors connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using SAP SuccessFactors

To install the SAP SuccessFactors connector, run:

```bash
npm install @prismatic-io/components-sap-successfactors
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import sapSuccessfactors from "@prismatic-io/components-sap-successfactors";

// Inside a flow's onExecution
const result = await sapSuccessfactors.actions.<actionKey>({
  connection: context.configVars["SAP SuccessFactors Connection"],
  // ...the action's other inputs
});
```

Please see the [SAP SuccessFactors connector documentation](https://prismatic.io/docs/components/sap-successfactors/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
