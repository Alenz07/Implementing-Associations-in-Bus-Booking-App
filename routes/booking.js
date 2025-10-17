const express  = require("express")
const router = express.Router()
const booking = require("../controller/bookings")
router.post("/",booking.add_booking)


module.exports = router