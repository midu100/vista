import express from "express";
import mongoose from "mongoose";
import 'dotenv/config'
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/productRoutes.js";
import dbConfig from './dbConfig/index.js'


const app = express();

app.use(cors());

app.use(express.json());

const PORT = process.env.PORT || 5000;

dbConfig()
app.use('/api',router)

app.listen(PORT,()=>{
  console.log('server is running')
})
