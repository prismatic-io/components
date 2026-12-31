<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-jira-service-management</h1>
</div>

Interact with the Jira Service Management API to manage service requests, issues, request types, queues, and approvals. This package is Prismatic's Jira Service Management connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Jira Service Management

To install the Jira Service Management connector, run:

```bash
npm install @prismatic-io/components-jira-service-management
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import jiraServiceManagement from "@prismatic-io/components-jira-service-management";

// Inside a flow's onExecution
const result = await jiraServiceManagement.actions.<actionKey>({
  connection: context.configVars["Jira Service Management Connection"],
  // ...the action's other inputs
});
```

Please see the [Jira Service Management connector documentation](https://prismatic.io/docs/components/jira-service-management/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
