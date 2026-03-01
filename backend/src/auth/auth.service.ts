import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/user/schema/user.schema';
import { UserDocumet } from 'src/user/schema/user.schema';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from "bcrypt"
@Injectable()
export class AuthService {
    constructor(@InjectModel(User.name) private userModel:Model<UserDocumet>,private jwtService:JwtService){}
   async signup(data,res){
        const user=await this.userModel.findOne({email:data.email})
        if(user){
            return {
                success:false,
                message:"user already exist"
            }
        }
        const hashPassword=await bcrypt.hash(data.password,10)
        const newUser=await this.userModel.create({...data,password:hashPassword})
        const token=this.jwtService.sign({
            sub:newUser.id,
            email:newUser.email
        })
       res.cookie('token', token, {
  httpOnly: true,
  secure: false,
  sameSite: 'lax', // local host me better
  maxAge: 24*60*60*1000
});
        return{
            success:true,
            message:"Registerd",
            token
        }
        


    }
    async login(data,res){
        const user=await this.userModel.findOne({email:data.email})
        if(!user){
            return{
                success:false,
                message:"Not Registerd"
            }
        }
        const isMatch=await bcrypt.compare(data.password,user.password)
        if(!isMatch){
            return {
                success:false,
                message:"Invalid credentials"
            }
        }
        const token=this.jwtService.sign({
            sub:user.id,
            email:user.email
        })
     res.cookie('token', token, {
  httpOnly: true,
  secure: false,
  sameSite: 'lax', // local host me better
  maxAge: 24*60*60*1000
});
        return{
            success:true,
            message:"loged in",
            token
        }

        
    }
}
