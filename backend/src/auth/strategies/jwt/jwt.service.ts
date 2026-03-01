import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy,ExtractJwt } from 'passport-jwt';
@Injectable()
export class JwtService extends PassportStrategy(Strategy) {
    constructor(){
        super({
            jwtFromRequest:ExtractJwt.fromExtractors([
                (req)=>req?.cookies?.token
            ]),
            ignoreExpiration:false,
            secretOrKey:"mysecretkey"
        })
    }
    async validate(payload){
        return{
            userId:payload.sub,
            email:payload.email
        }
    }
}
