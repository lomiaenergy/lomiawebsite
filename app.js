// cPanel / Passenger startup file. The server bundle is ESM, so load it dynamically.
import('./.output/server/index.mjs').catch((err) => { console.error(err); process.exit(1); });
