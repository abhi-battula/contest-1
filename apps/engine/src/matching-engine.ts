import type { createUserType, orderType } from "common";
import { createOrder, createUser, resetMemory } from "./utils/helper";

export async function manageRoute(payload:{ event: string; data?: {}; }){
    if(payload.event === "reset"){
        resetMemory();
        return;
    }
    if(payload.event === "create_order"){
        console.log("data---->",payload.data);
        
        const response = await createOrder(payload.data as orderType);
        return response;
    }
    if(payload.event === "create_user"){
        await createUser(payload.data as createUserType)
    }
}