<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-frontify</h1>
</div>

Frontify is a comprehensive brand management platform that enables organizations to create, manage, and distribute brand assets, guidelines, and digital content across teams and channels, streamlining brand consistency and collaboration. This package is Prismatic's Frontify connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Frontify

To install the Frontify connector, run:

```bash
npm install @prismatic-io/components-frontify
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import frontify from "@prismatic-io/components-frontify";

// Inside a flow's onExecution
const result = await frontify.actions.<actionKey>({
  connection: context.configVars["Frontify Connection"],
  // ...the action's other inputs
});
```

Please see the [Frontify connector documentation](https://prismatic.io/docs/components/frontify/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
