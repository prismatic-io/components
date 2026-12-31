<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-cloud-storage</h1>
</div>

Manage files in a Google Cloud Platform (GCP) Cloud Storage bucket. This package is Prismatic's Google Cloud Storage connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Cloud Storage

To install the Google Cloud Storage connector, run:

```bash
npm install @prismatic-io/components-google-cloud-storage
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleCloudStorage from "@prismatic-io/components-google-cloud-storage";

// Inside a flow's onExecution
const result = await googleCloudStorage.actions.<actionKey>({
  connection: context.configVars["Google Cloud Storage Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Cloud Storage connector documentation](https://prismatic.io/docs/components/google-cloud-storage/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
