import * as fs from "fs"
import * as path from "path"
import * as z from "zod"
import { tool } from "langchain"

const filePath = path.join(process.cwd(),'data','dummyData.json')

const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
export const deliveryStatusTool=tool(
    async({},config)=>{
        const orderId=config.context.orderId
    
        if(!orderId){
            throw new Error("OrderId not Found")
        }
        const deliveryStatus=data.deliveries.find((order)=>order.orderId==orderId)
        console.log("Context orderId:", orderId)
// console.log("Orders userIds:", data.orders.map(o => o.userId))
     return deliveryStatus

    },
    {
        name:"get_delivery_status",
        description:"Fetch user delivery status  according to orderId",
        schema:z.object({orderId: z.string().optional(),})
    }
)