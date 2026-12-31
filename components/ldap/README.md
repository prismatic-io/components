<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-ldap</h1>
</div>

Connect to an Active Directory server. This package is Prismatic's Active Directory connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Active Directory

To install the Active Directory connector, run:

```bash
npm install @prismatic-io/components-ldap
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import ldap from "@prismatic-io/components-ldap";

// Inside a flow's onExecution
const result = await ldap.actions.<actionKey>({
  connection: context.configVars["Active Directory Connection"],
  // ...the action's other inputs
});
```

Please see the [Active Directory connector documentation](https://prismatic.io/docs/components/ldap/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
