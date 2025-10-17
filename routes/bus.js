const express  = require("express")
const router = express.Router()
const bus = require("../controller/buses")
const booking = require("../controller/bookings")
router.post("/",bus.create_Bus)
router.get("/:id",booking.get_bus_bookings)

module.exports = router