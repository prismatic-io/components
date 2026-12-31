<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-gotowebinar</h1>
</div>

GoTo Webinar is a platform for hosting, managing, and attending live or pre-recorded webinars. This package is Prismatic's GoTo Webinar connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using GoTo Webinar

To install the GoTo Webinar connector, run:

```bash
npm install @prismatic-io/components-gotowebinar
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import gotowebinar from "@prismatic-io/components-gotowebinar";

// Inside a flow's onExecution
const result = await gotowebinar.actions.<actionKey>({
  connection: context.configVars["GoTo Webinar Connection"],
  // ...the action's other inputs
});
```

Please see the [GoTo Webinar connector documentation](https://prismatic.io/docs/components/gotowebinar/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
