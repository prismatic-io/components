<div align="center">
  <img src="https://prismatic.io/favicon-48x48.png" alt="Prismatic" />
  <h1>@prismatic-io/components-redis</h1>
</div>

Manage items in a Redis database. This package is Prismatic's Redis connector as an npm package, for use in [code-native integrations](https://prismatic.io/docs/integrations/code-native/).

## Using Redis

To install the Redis connector, run:

```bash
npm install @prismatic-io/components-redis
```

Your integration must also depend on `@prismatic-io/spectral`, which this package declares as a peer dependency; both must resolve to a single copy of spectral.

```ts
import redis from "@prismatic-io/components-redis";

// Inside a flow's onExecution
const result = await redis.actions.<actionKey>({
  connection: context.configVars["Redis Connection"],
  // ...the action's other inputs
});
```

Please see the [Redis connector documentation](https://prismatic.io/docs/components/redis/) for its actions, triggers, data sources and connections.

## License

This package is Apache-2.0 licensed.
