import { Router } from "express";
import { createOrder, createUser, resetAll } from "./service";
import { createUserSchema, orderSchema } from "common";
// import { orderSchema } from "./zod-schema";

export const appRouter = Router();


appRouter.post("/engine",async (req,res)=>{
    const body = req.body;
    // do basic validation 
    // send to server

    // const response = await new Promise((resolve,reject)=>{
    //     const requestId = crypto.randomUUID();
    //     const payload = {...body,requestId};
    //     requests.set(requestId,resolve);
    //     provider.lPush("be-en",payload);

    // })
})

appRouter.post("/reset",async (req,res,next)=>{
    //Reset all users, balances, positions, orders.
    console.log("inside router");
    
    await resetAll();
    return res.json({ "ok": true });
})

appRouter.post("/orders",async (req,res,next)=>{
    const body = req.body;
    const validation = orderSchema.safeParse(body);

    // do validation the body
    if(!validation.success){
        return ;//todo
    }

   const response = await createOrder(validation.data)

    return res.json(response);
})

appRouter.post("/users/:userId/balance",(req,res,next)=>{

})

appRouter.post("/users",async (req,res,next)=>{
    const body = req.body;
    const validation = createUserSchema.safeParse(body);
    if(!validation.success){
        return res.send("fail") // todo
    }
    const ans = await createUser(validation.data);
    return res.status(200).json({"userId":ans})
})
