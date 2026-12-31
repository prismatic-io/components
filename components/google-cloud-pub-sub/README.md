<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-cloud-pub-sub</h1>
</div>

Manage topics, subscriptions, and messages in Google Cloud Pub/Sub. This package is Prismatic's Google Cloud Pub/Sub connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Cloud Pub/Sub

To install the Google Cloud Pub/Sub connector, run:

```bash
npm install @prismatic-io/components-google-cloud-pub-sub
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleCloudPubSub from "@prismatic-io/components-google-cloud-pub-sub";

// Inside a flow's onExecution
const result = await googleCloudPubSub.actions.<actionKey>({
  connection: context.configVars["Google Cloud Pub/Sub Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Cloud Pub/Sub connector documentation](https://prismatic.io/docs/components/google-cloud-pub-sub/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
