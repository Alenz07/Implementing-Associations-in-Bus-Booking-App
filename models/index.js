const bookings = require("./bookings")
const buses  = require("./buses")
const users = require("./users")
users.hasMany(bookings)
bookings.belongsTo(users)
buses.hasMany(bookings);
bookings.belongsTo(buses);

module.exports = {bookings,buses,users}
