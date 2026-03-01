import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { Chat } from './schema/chat.schema';
import { ChatSchema } from './schema/chat.schema';
import { MongooseModule } from '@nestjs/mongoose';
// import { ChatGateway } from './chat.gateway';
import { ChatController } from './chat.controller';
import { SystempromptModule } from 'src/systemprompt/systemprompt.module';
import { AiModule } from 'src/ai/ai.module';
@Module({
  imports:[SystempromptModule,MongooseModule.forFeature([{name:Chat.name,schema:ChatSchema}]),AiModule],
  providers: [ChatService],
  controllers: [ChatController]
})
export class ChatModule {}
