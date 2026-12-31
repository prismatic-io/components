<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-firebase</h1>
</div>

Create, read, update, and delete documents in a Firebase Cloud Firestore database collection. This package is Prismatic's Firebase connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Firebase

To install the Firebase connector, run:

```bash
npm install @prismatic-io/components-firebase
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import firebase from "@prismatic-io/components-firebase";

// Inside a flow's onExecution
const result = await firebase.actions.<actionKey>({
  connection: context.configVars["Firebase Connection"],
  // ...the action's other inputs
});
```

Please see the [Firebase connector documentation](https://prismatic.io/docs/components/firebase/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
