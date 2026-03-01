import { Injectable } from '@nestjs/common';
import { contextSchema } from './contextSchema';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ConfigService } from '@nestjs/config';
import { createAgent } from 'langchain';
import { ChatGroq } from '@langchain/groq';
import { SYSTEM_PROMPT } from 'src/chat/prompts/prompts';
import { HumanMessage } from 'langchain';
import { AIMessage } from 'langchain';
import { orderHistoryTool } from 'src/chat/tools/orderHistortTool.tools';
import { paymentStatusTool } from 'src/chat/tools/paymentStatusTool.tools';
import { refundStatusTool } from 'src/chat/tools/refundsStatusTool.tools';
import { deliveryStatusTool } from 'src/chat/tools/deliveryStatusTool.tools';
@Injectable()
export class AiService {
    private agent
    constructor(private configService:ConfigService){
        const groqApiKey=this.configService.get('GROQ_API_KEY')
        const geminiApiKey=this.configService.get('GEMINI_API_KEY')
        const model=new ChatGroq({
            apiKey:groqApiKey,
           model:"openai/gpt-oss-20b",

            temperature:0.3
        })
        this.agent=createAgent({
           model,
           tools:[orderHistoryTool,paymentStatusTool,refundStatusTool,deliveryStatusTool],
           systemPrompt: SYSTEM_PROMPT,
           contextSchema
        })
    }
async getReply(payload){
    const {context}=payload
    console.log("aicontext",context)
 const message=[
    // ...payload.history.map((msg)=>(
    //     msg.role=="user"?new HumanMessage(msg.content):new AIMessage(msg.content)
    // )),
    new HumanMessage(payload.userMessage)

 ]
 const res=await this.agent.invoke({messages:message},{context})
 console.log(res)
 const toolMessage=res.messages.find((msg)=> msg._getType?.() === "tool")
 if (toolMessage) {
  const toolName = toolMessage.name;

  if (toolName === "get_order_history") {
    return {
      type: "order_list",
      data: JSON.parse(toolMessage.content),
    };
  }}

  // 🔥 STEP 2 — Normal chat
  const lastMessage = res.messages.at(-1);

  return {
   
    data: lastMessage.content
  };
}
}
    

//  