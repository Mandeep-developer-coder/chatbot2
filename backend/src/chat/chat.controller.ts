import { Controller,Post,UseGuards,Body,Req } from '@nestjs/common';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
    constructor(private readonly chatService:ChatService){}
   @UseGuards(JwtGuard)
   @Post()
  sendMessage(@Body() body:{message: string,orderId?:string}, @Req() req) {
    console.log("Msg",body.message)
     console.log("orderId",body.orderId)
  const userId = req.user.userId;
  return this.chatService.getAiReply(body.message, userId,body.orderId);
}


}
