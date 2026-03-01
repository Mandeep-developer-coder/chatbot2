export interface AgentPayload{
    context:{
        userId:string,
        orderId?:string
    },
    // history:{   role: "user" | "assistant";
    // content: string;}[],
    userMessage:string
}