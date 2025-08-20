
import mongoose from "mongoose"
import { connectDb } from "../db/db.js"
import { Todo } from "../models/todos/todo.model.js"
await connectDb()

export const createUser = async (req,res)=>{
    try {
        const todo=new Todo(req.body)
        todo.save()
    } catch (error) {
        console.log(error)
    }
}