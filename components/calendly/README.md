<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-calendly</h1>
</div>

Manage the scheduling of events, attendee availability, and retrieve data on users and attendees. This package is Prismatic's Calendly connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Calendly

To install the Calendly connector, run:

```bash
npm install @prismatic-io/components-calendly
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import calendly from "@prismatic-io/components-calendly";

// Inside a flow's onExecution
const result = await calendly.actions.<actionKey>({
  connection: context.configVars["Calendly Connection"],
  // ...the action's other inputs
});
```

Please see the [Calendly connector documentation](https://prismatic.io/docs/components/calendly/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
