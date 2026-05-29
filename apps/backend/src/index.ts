import { resolve } from "bun";
import express from "express"
import { createClient } from "redis";
import { appRouter } from "./router";

const provider = await createClient().on('error',()=>{console.log("error connecting ot the client")})
await provider.connect()
const consumer = await createClient().on('error',()=>{console.log("error connecting ot the client")})
await consumer.connect()
const app = express()
app.use(express.json());
app.get('/test',(req,res)=>{
    console.log("inside get method");
    res.send("cool , i am working")
})

app.use("/api",appRouter)



// app.use((error,_req,res,next)=>[
    
// ])
app.listen(3000,()=>{console.log("i am rugnning art 3000");
})


console.log("Hello via Bun!");
