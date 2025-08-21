import express from "express"
// const express = require("express");
import noteRoutes from "./routes/noteRoutes.js"
import {connectDB} from "./config/db.js" // this how to call when using a method or a function


import dotenv from "dotenv";
import rateLimiter from "./middleware/ratelimiter.js";

import cors from 'cors';

// Create the Express
const app = express();


app.use(express.json()); //this is a middleware  will parse the body to json?

// app.use((request, response, next)=>{
//     console.log (`${request.method} , ${request.url}`)
//     console.log ("we can send a new Request Function")
//     next();
// });
app.use(cors());
app.use(rateLimiter) ;

app.use("/api/notes", noteRoutes);




dotenv.config();



connectDB();
// console.log(process.env.MONGO_URI);

//BEst Practices

//300 redirection 
//400 Client Error
// - 401 -? unaotirzed
// -- 403  - forbidden
// 404 not found
// 429 repeat
//500 Server Error

// app.post("/api/notes", (request , response)=>{
//     response.status(201).send("You got has been created successfully");
// })




const port = process.env.PORT || 5001;
app.listen(port , ()=> {
    console.log("Server Has Started on: ", port)})