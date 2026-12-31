<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>Prismatic Components</h1>
</div>

This repository contains the source code of [Prismatic](https://prismatic.io/docs/)'s built-in connectors for third-party apps and services. You can install them from npm in a code-native integration, fork one as the starting point for a custom connector, or read them as working examples.

"Connector" and "component" mean the same thing here: the docs mostly say "connector", while CLI commands, package names, and this repository often say "component".

## Use a connector in a code-native integration

Connectors are published to npm as `@prismatic-io/components-<key>`. For example, to install the [Slack connector](https://prismatic.io/docs/components/slack/) in a code-native integration, run:

```bash
npm install @prismatic-io/components-slack
```

Each connector has its own directory in `components/`. A few packages aren't named after their directory, so check the `name` field in the connector's `package.json` before you install it.

See [existing components in code-native](https://prismatic.io/docs/integrations/code-native/existing-components/) for how to configure connections and call actions, triggers, and data sources from TypeScript.

## Build on a connector

If a connector lacks something you need, copy its directory or fork this repository, then publish your version as a private connector. For the steps, see [fork a built-in connector](https://prismatic.io/docs/custom-connectors/fork-built-in-connector/).

## Documentation

- [Connector catalog](https://prismatic.io/docs/components/): the actions, triggers, data sources, and connections of every built-in connector
- [Custom connectors](https://prismatic.io/docs/custom-connectors/): write, test, and publish your own
- [Code-native integrations](https://prismatic.io/docs/integrations/code-native/): build integrations in TypeScript

## Related repositories

- [spectral](https://github.com/prismatic-io/spectral): the TypeScript SDK that these connectors are built with
- [examples](https://github.com/prismatic-io/examples): example connectors and integrations
- [agent-skills](https://github.com/prismatic-io/agent-skills): skills that help AI coding assistants build connectors and integrations

## Contribution Policy

Prismatic does not accept community contribution on these components.

You are welcome to fork this repository and build upon any of the components within, but pull requests are not available to anyone outside the organization.

## Modification and Support Policy

As with any custom code running on the Prismatic platform, any modified version of these components is unsupported by Prismatic and entirely the creator's responsibility.

## Feature Requests and Bug Reports

If you would like to report a bug or make a feature request, please reach out to Prismatic customer support or your account manager.

## License

This repository is [Apache-2.0 licensed](./LICENSE).
