<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-azure-cosmos-db</h1>
</div>

Manage databases, collections, and documents within Azure Cosmos DB. This package is Prismatic's Azure Cosmos DB connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Azure Cosmos DB

To install the Azure Cosmos DB connector, run:

```bash
npm install @prismatic-io/components-azure-cosmos-db
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import azureCosmosDb from "@prismatic-io/components-azure-cosmos-db";

// Inside a flow's onExecution
const result = await azureCosmosDb.actions.<actionKey>({
  connection: context.configVars["Azure Cosmos DB Connection"],
  // ...the action's other inputs
});
```

Please see the [Azure Cosmos DB connector documentation](https://prismatic.io/docs/components/azure-cosmos-db/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
