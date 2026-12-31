<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-cloud-bigquery</h1>
</div>

BigQuery is Google Cloud's fully managed, petabyte-scale, and cost-effective analytics data warehouse that lets you run analytics over vast amounts of data in near real time. This package is Prismatic's Google Cloud BigQuery connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Cloud BigQuery

To install the Google Cloud BigQuery connector, run:

```bash
npm install @prismatic-io/components-google-cloud-bigquery
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleCloudBigquery from "@prismatic-io/components-google-cloud-bigquery";

// Inside a flow's onExecution
const result = await googleCloudBigquery.actions.<actionKey>({
  connection: context.configVars["Google Cloud BigQuery Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Cloud BigQuery connector documentation](https://prismatic.io/docs/components/google-cloud-bigquery/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
