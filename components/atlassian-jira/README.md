<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-atlassian-jira</h1>
</div>

Manage issues, comments, projects, and users in Jira. This package is Prismatic's Jira connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Jira

To install the Jira connector, run:

```bash
npm install @prismatic-io/components-atlassian-jira
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import atlassianJira from "@prismatic-io/components-atlassian-jira";

// Inside a flow's onExecution
const result = await atlassianJira.actions.<actionKey>({
  connection: context.configVars["Jira Connection"],
  // ...the action's other inputs
});
```

Please see the [Jira connector documentation](https://prismatic.io/docs/components/atlassian-jira/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
