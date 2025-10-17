const express  = require("express")
const router = express.Router()
const users = require("../controller/users")
const booking = require("../controller/bookings")
router.post("/",users.add_user)
router.get("/:id",booking.get_booking_user)
module.exports  = router