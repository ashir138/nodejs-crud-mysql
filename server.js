const express = require('express');
const colors = require('colors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const mySqlPool = require('./config/db');

//config dotenv
dotenv.config();

//restObject
const app = express();

//miiddleWare
app.use(express.json()); // we add this to Accept JSON Data as Request
app.use(morgan("dev")); // We use this to see the hitting API Indo on terminal

//routes
app.use('/api/v1/student', require("./routes/studentRoutes"))
app.get('/test', (req, res) => {
    res.status(200).send("<h1>Welcome to Node JS</h1>")
});

//port
const PORT = process.env.PORT || 8080;

//conditionally Listen
mySqlPool.query("SELECT 1").then(() => {

    //MY SQL
    console.log("My SQL DB Connected Successfully");
    //listen
    app.listen(PORT, () => {
        console.log(`Server is running ${PORT} Port`.bgRed.black);
    });
}).catch((err) => {
    console.log(err)
})

