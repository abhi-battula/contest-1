import { createClient } from "redis"

const provider = createClient().on('error',()=>{console.log("error connecting ot the client")})
await provider.connect()
const consumer = createClient().on('error',()=>{console.log("error connecting ot the client")})
await consumer.connect()

export {provider,consumer}