console.log("Hello via Bun!");
import { createClient } from "redis";
import { manageRoute } from "./matching-engine";

const provider = createClient().on('error', () => { console.log("error connecting ot the client") })
await provider.connect();
const consumer = createClient().on('error', () => { console.log("error connecting ot the client") })
await consumer.connect()

async function loop() {
    while (true) {
        console.log("lllllllllll");

        const response = await consumer.brPop('toengine', 2);
        if(!response) continue;
        //element--> {"event":reset , data:{}}
        const resBody = JSON.parse(response.element);
        console.log("res---->", resBody);
        const returnObject = await manageRoute(resBody);
        console.log("return object from manage route--->",returnObject);
        if(!returnObject) continue //todo
        await provider.lPush('tobackend',JSON.stringify(returnObject));


    }
}
loop()