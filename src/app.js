const weatherRoutes = require("./routes/weatherRoutes")
const express = require('express')
const app = express()
const cors = require("cors")
const {connectRedis} = require("./services/redisClient")

const startServer = async () => {
  await connectRedis();
}
// helper to print routes for debugging
function printRoutes() {
  if (!app._router) return;
  console.log('Registered routes:');
  app._router.stack.forEach(mw => {
    if (mw.route) {
      const methods = Object.keys(mw.route.methods).join(',').toUpperCase();
      console.log(`${methods} ${mw.route.path}`);
    }
  });
}
console.log("✅ APP INITIALIZED");
app.use(express.json())

app.use(cors({
  origin: 'http://localhost:3000', // Bisa dari mana saja
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use("/weather",weatherRoutes)

// dump routes once everything is set up
printRoutes()

module.exports = {app, startServer}