import { Controller,Post,Req,Body,Res } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
   constructor(private authService:AuthService){}
   @Post('signup')
   signup(@Body() data,@Res({passthrough:true})res){
    return this.authService.signup(data,res)
   }
   @Post('login')
   login(@Body()data,@Res({passthrough:true})res){
    return this.authService.login(data,res)
   }

}
