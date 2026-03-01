import { Module } from '@nestjs/common';
import { SystempromptController } from './systemprompt.controller';
import { SystempromptService } from './systemprompt.service';
import { System } from './schema/systemprompt.schema';
import { SystemSchema } from './schema/systemprompt.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports:[MongooseModule.forFeature([{name:System.name,schema:SystemSchema}])],
  controllers: [SystempromptController],
  providers: [SystempromptService],
  exports:[MongooseModule]
})
export class SystempromptModule {}
