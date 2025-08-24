 import multer from "multer";
 
 
 export const storage = multer.diskStorage({
  destination: 'uploads',
  filename:(req,file,Callback)=>{
    Callback(null, Date.now() + '-' + file.originalname)
  }
  
 })

