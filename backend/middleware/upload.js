import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {fail} from './auth.js';
export const uploadDir=fileURLToPath(new URL('../uploads/',import.meta.url));fs.mkdirSync(uploadDir,{recursive:true});
const types={'.pdf':['application/pdf'],'.txt':['text/plain'],'.docx':['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],'.zip':['application/zip','application/x-zip-compressed']};
export const upload=multer({storage:multer.diskStorage({destination:uploadDir,filename:(req,file,cb)=>cb(null,randomUUID()+path.extname(file.originalname).toLowerCase())}),limits:{fileSize:10*1024*1024,files:1,fields:10},fileFilter:(req,file,cb)=>{const ext=path.extname(file.originalname).toLowerCase();cb(types[ext]?.includes(file.mimetype)?null:fail(400,'Chỉ hỗ trợ PDF, TXT, DOCX, ZIP.'),!!types[ext]?.includes(file.mimetype));}}).single('file');
export const meta=f=>f&&({storedName:f.filename,originalName:Buffer.from(f.originalname,'latin1').toString('utf8'),mime:f.mimetype,size:f.size});
export async function removeFile(f){if(f?.storedName)await fs.promises.unlink(path.join(uploadDir,path.basename(f.storedName))).catch(()=>{});}
export function download(res,f){if(!f)throw fail(404,'Không có tệp đính kèm.');res.download(path.join(uploadDir,path.basename(f.storedName)),f.originalName);}
