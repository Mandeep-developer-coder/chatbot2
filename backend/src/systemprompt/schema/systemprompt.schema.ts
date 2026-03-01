import { Prop,Schema,SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
export type SystemDocument=System & Document
@Schema({timestamps:true})
export class System{
@Prop({required:true})
    role:string
@Prop({required:true})
    prompt:string

}
export const SystemSchema=SchemaFactory.createForClass(System)