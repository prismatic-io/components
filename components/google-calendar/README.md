<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-google-calendar</h1>
</div>

Manage calendars and events in Google Calendar. This package is Prismatic's Google Calendar connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Google Calendar

To install the Google Calendar connector, run:

```bash
npm install @prismatic-io/components-google-calendar
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import googleCalendar from "@prismatic-io/components-google-calendar";

// Inside a flow's onExecution
const result = await googleCalendar.actions.<actionKey>({
  connection: context.configVars["Google Calendar Connection"],
  // ...the action's other inputs
});
```

Please see the [Google Calendar connector documentation](https://prismatic.io/docs/components/google-calendar/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
