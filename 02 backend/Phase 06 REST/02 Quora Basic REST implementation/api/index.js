// Vercel serverless entrypoint.
// Local par app src/server.js se listen() ke saath chalti hai,
// Vercel par Express app ko seedha handler ki tarah export karte hain.
module.exports = require("../src/app.js");
