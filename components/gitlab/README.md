<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-gitlab</h1>
</div>

Manage projects, issues, merge requests, branches, and repository files in GitLab.com or a self-managed GitLab instance, including instances on a private network. This package is Prismatic's GitLab connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using GitLab

To install the GitLab connector, run:

```bash
npm install @prismatic-io/components-gitlab
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import gitlab from "@prismatic-io/components-gitlab";

// Inside a flow's onExecution
const result = await gitlab.actions.<actionKey>({
  connection: context.configVars["GitLab Connection"],
  // ...the action's other inputs
});
```

Please see the [GitLab connector documentation](https://prismatic.io/docs/components/gitlab/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
