import * as fs from "fs"
import * as path from "path"
import * as z from "zod"
import { tool } from "langchain"

const filePath = path.join(process.cwd(),'data','dummyData.json')

const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
export const orderHistoryTool=tool(
    async({},config)=>{
        const userId=config.context.userId
        if(!userId){
            throw new Error("User not Found")
        }
        const orderHistory=data.orders.filter((order)=>order.userId==userId)
        console.log("Context userId:", userId)
console.log("Orders userIds:", data.orders.map(o => o.userId))
     return JSON.stringify(orderHistory)

    },
    {
        name:"get_order_history",
        description:"Fetch user order history",
        schema:z.object({})
    }
)