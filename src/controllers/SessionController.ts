import User from "./models/User";
import { type Request, type Response } from "express";

class SessionController {
    async store(req :Request, res :Response){
        console.log(req.body);
        const { email } = req.body;

        if(!email){
            return res.status(400).json({error: "O campo é válido"});
        }

        const user = await User.create({email});

        return res.status(201).json(user);
    }

    async update(req :Request, res :Response){
        console.log("🚀 ~ SessionController ~ update ~ req.body:", req.body)
        
        const { user_id } = req.headers;
        const { email } = req.body;

        if(!user_id){
            return res.json(401).json({error: "Sem autenticação"})
        }

        if(!email){
            return res.status(400).json({error: "O campo é válido"});
        }

        await User.findByIdAndUpdate(user_id, email);

        return res.status(200).json({message: "Usuário atualizado"});
    }

    async destroy(req :Request, res :Response){
        const { user_id } = req.headers;
        if(!user_id){
            return res.status(401).json({error: "Sem autenticação"});
        }
        await User.findByIdAndDelete(user_id);

        return res.status(200).json({message: "Usuário deletado"});
    }
}

export default new SessionController();