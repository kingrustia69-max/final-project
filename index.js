// index.js

const express = require("express");
const app = express();
const port = 3005;
const db = require("./models");

const BoatRouter = require('./routes/boat');
const PassengerRouter = require('./routes/passenger');
const PaymentRouter = require('./routes/payment');
const RouteRouter = require('./routes/route');
const TripRouter = require('./routes/trip');

app.use(express.json());

app.use("/api/Boat", BoatRouter);
app.use("/api/Passenger/trip/:id", PassengerRouter);
app.use("/api/Payment", PaymentRouter);
app.use("/api/Route", RouteRouter);
app.use("/api/Trip", TripRouter);

app.get("/", (req, res) => {
    res.send("Ayyyy Okeyyyyy!");
});

db.sequelize.sync().then(() => {
    app.listen(port, () => 
        console.log(`Server listening at http://localhost:${port}`)
    );
});