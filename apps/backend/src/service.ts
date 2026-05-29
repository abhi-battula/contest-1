// import type { orderType } from "./zod-schema";
import type { createUserType, orderType } from "common";
import { consumer, provider } from "./redis";
import { resolve } from "bun";

const requests = new Map<string, any>();

export async function resetAll() {
    //send an event to redis queue and reset everthing
    console.log("inside reset all service");

    const payload = {
        "event": "reset",
        "data": {}
    }
    await provider.lPush('mylist', 'hello');
    console.log("123456789");

    await provider.lPush('toengine', JSON.stringify(payload));

    return;
}

export async function createOrder(order: orderType) {
    console.log("inside createorder service--->", order);

    const engineRes = await new Promise((resolve, reject) => {
        const req_id = crypto.randomUUID();

        const payload = {
            "event": "create_order",
            "data": { ...order, req_id }
        };

        requests.set(req_id, resolve);
        provider.lPush('toengine', JSON.stringify(payload));
    })

    console.log("*****resolved******", engineRes);

    return engineRes;


}

export async function createUser(data: createUserType) {
    const payload = {
        "event": "create_user",
        "data": data
    };

    await provider.lPush('toengine', JSON.stringify(payload));

    return data.userId
}

async function engineLoop() {
    while (true) {
        console.log("inside engineloop from service");

        const response = await consumer.brPop("tobackend", 2);
        if (!response) continue
        // console.log("res---->",response);
        const ans = JSON.parse(response.element);
        console.log("and------>", ans);

        requests.get(ans.req_id)(ans);



    }
}



engineLoop();
