import jwt from 'jsonwebtoken';
import {User} from '../models/index.js';
export const fail=(status,message)=>Object.assign(new Error(message),{status});
export async function auth(req,res,next){
 const token=req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
 if(!token) throw fail(401,'Vui lòng đăng nhập.');
 let payload;try{payload=jwt.verify(token,process.env.JWT_SECRET,{algorithms:['HS256']});}catch{throw fail(401,'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.');}
 req.user=await User.findById(payload.sub);if(!req.user||req.user.locked)throw fail(403,'Tài khoản không khả dụng.');next();
}
export const roles=(...allowed)=>(req,res,next)=>{if(!allowed.includes(req.user.role))throw fail(403,'Bạn không có quyền thực hiện thao tác này.');next();};
