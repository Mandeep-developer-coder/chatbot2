// src/chat/chat.service.ts
import { Injectable } from '@nestjs/common';
import { createAgent } from 'langchain';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ConfigService } from '@nestjs/config';
import { Types, Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { HumanMessage, AIMessage, SystemMessage } from 'langchain';
import { Chat, ChatDocument } from './schema/chat.schema';
import { System, SystemDocument } from 'src/systemprompt/schema/systemprompt.schema';
import { ChatGroq } from '@langchain/groq';
import { AiService } from 'src/ai/ai.service';
import { AgentPayload } from './context.interface';
@Injectable()
export class ChatService {
  private selectedOrders=new Map<string,string>
    constructor(@InjectModel(Chat.name) private chatModel:  Model<ChatDocument>,private aiService:AiService ){}

    async saveMessage(message:any,role:string,userId:string){
              await this.chatModel.create({userId:new Types.ObjectId(userId),role,message})
    }
async getAiReply(message:any,userId:string,orderId?:string){
   await this.saveMessage(message,"user",userId)
   const history = await this.chatModel
  
  .find({ userId: new Types.ObjectId(userId) })
  .sort({ createdAt: 1 })   
  .limit(10);
   console.log("history",history)
   const context:any={userId}

   if(orderId){
    context.orderId=orderId
   }
   console.log("contextservice",context)
  const payload:AgentPayload={
    context,
    // context:{
    //   userId
    // },
    // history:history.map((msg)=>(
    //     {role:msg.role,content:msg.message}
    // )),
    userMessage:message

  }
   console.log("payload",payload)
  const aiReply=await this.aiService.getReply(payload)
  await this.saveMessage(aiReply,"assistant",userId)
     console.log("aireply",aiReply)
     if (aiReply.type === "order_list") {
  return {
    type: "order_list",
    orders: aiReply.data
  };
}

return {
  type: "text",
  message: aiReply.data
};
     




}
}