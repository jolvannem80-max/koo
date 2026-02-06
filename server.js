// Render entrypoint shim.
// Render service is configured to run `node src/server.js`.
// We delegate to the existing root `server.js`.
const path = require('path');
require(path.join(__dirname, '..', 'server.js'));
