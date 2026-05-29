import type { createUserType, orderType } from "common";
import { BALANCES, FILLS, ORDERBOOKS, ORDERS, POSITIONS, USERS } from "../types/exchange";

export function resetMemory(){
    BALANCES.clear();
    FILLS.length = 0;
    ORDERBOOKS.clear();
    ORDERS.clear();
    POSITIONS.clear();
    USERS.length = 0;
}

export async function createOrder(order:orderType){
    console.log("recieved the order in engine function ",order);
    // setTimeout(()=>{
    //     return "craxy bhai";
    // },4000)
    const req_id = order.req_id!;
    return {
        req_id,
        "msg":"cool"
    };
    
}

export async function createUser(user:createUserType){
    const userId = user.userId;
    const userObj = {userId}
    USERS.push(userObj);
}