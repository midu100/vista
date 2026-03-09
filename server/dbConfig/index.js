import mongoose  from "mongoose";

const dbConfig = ()=>{
    mongoose.connect(process.env.DB_STRING)
      .then(() => console.log('Connected!'));
}

export default dbConfig