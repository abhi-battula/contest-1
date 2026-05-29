console.log("Hello via Bun!");

import { z } from "zod"


// {
//   "userId": "alice",
//   "symbol": "BTC-PERP",
//   "side": "long",
//   "type": "limit",
//   "price": 105,
//   "quantity": 5,
//   "leverage": 1,
//   "postOnly": false,
//   "clientOrderId": "optional-client-id"
// }

export const orderSchema = z.object({
    userId: z.string(),
    symbol: z.string(),
    side: z.enum(["long", "short"]),
    type: z.enum(["limit", "market"]),
    price: z.number().positive(),
    quantity: z.number().positive(),
    leverage: z.number().positive().min(1),
    postOnly: z.boolean(),
    clientOrderId: z.string().optional()
})

export type orderType = z.infer<typeof orderSchema>

export const createUserSchema = z.object({
    userId : z.string(),
    initialBalance : z.number().nonnegative()
})

export type createUserType = z.infer<typeof createUserSchema>;