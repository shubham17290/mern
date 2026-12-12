// Entry point: app ko port par chalao.
// Run: npm start   (ya auto-reload ke liye: npm run dev)

const app = require("./app");

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log(`listening to port : ${port}`);
});
