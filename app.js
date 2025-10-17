const db = require("./utils/database")
const express = require("express");
const mysql = require("mysql2"); 
const router = express.Router()
const app = express();
const bus  = require("./routes/bus")
const users  = require("./routes/users")
const { Users, Buses, Bookings } = require("./models");
const bookings = require("./routes/booking")
app.use(express.json());
app.use("/bookings",bookings)
app.use("/buses", bus)
app.use("/users", users)

app.get("/", (req, res) => {
    console.log("Request received!");
    res.send("Hello, This is bus ticketing system");
});

db.sync({ force: false })
  .then(() => {
    app.listen(2000, () => {
      console.log(" Server is running on http://localhost:2000");
    });
  })
  .catch((err) => {
    console.error("❌ Database sync failed:", err);
  });
