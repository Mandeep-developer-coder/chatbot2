import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types, Schema as MongooseSchema } from "mongoose";
import { User } from "src/user/schema/user.schema";

export type ChatDocument = Chat & Document;

@Schema({ timestamps: true })
export class Chat {

  @Prop({ required: true, type: Types.ObjectId, ref: User.name })
  userId: Types.ObjectId;

@Prop({ enum: ["user", "assistant"], required: true })
role: "user" | "assistant";
  @Prop({ required: true, type: MongooseSchema.Types.Mixed })
  message: any;
}

export const ChatSchema = SchemaFactory.createForClass(Chat);