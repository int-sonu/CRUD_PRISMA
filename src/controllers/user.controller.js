import prisma from "../db/prisma.js";

export const CreateUser=async(req,res)=>{
    const user=await prisma.user.create({
        data:req.body,
    })
    res.status(200).json(user)
}

//find all users
export const readalluser=async (req,res)=>{
    const users=await prisma.user.findMany();
    res.json(users)
}

//find one user

export const readoneuser=async(req,res)=>{
    const user=await prisma.user.findUnique({
        where:{id:Number(req.params.id)},

    })
    res.json(user)
}

//update

export const updateuser=async (req,res)=>{
    const updateduser=await prisma.user.update({
        where:{id:Number(req.params.id)},
        data:req.body,

    })
    res.json(updateduser)
}

//delete user

export const deleteduser=async(req,res)=>{
    const user=await prisma.user.delete({
     where:{id:Number(req.params.id)},
    })
    res.json({message:"user deleted"})
}