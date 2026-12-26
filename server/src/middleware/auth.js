import jwt from 'jsonwebtoken';
export function verifyToken(req,res,next){const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):null;if(!token)return res.status(401).json({message:'Authentication required'});try{req.user=jwt.verify(token,process.env.JWT_SECRET);next()}catch{return res.status(401).json({message:'Invalid or expired token'})}}
export const allowRoles=(...roles)=>(req,res,next)=>roles.includes(req.user?.role)?next():res.status(403).json({message:'You do not have permission'});
export const verifyRenter=allowRoles('customer'); export const verifyOwner=allowRoles('owner'); export const verifyAdmin=allowRoles('admin');
