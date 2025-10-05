import express from 'express';
import mongoose from 'mongoose';
import routes from './routes.js';

class App {
    server :express.Application;
    URL :string;
    constructor(){
        this.server = express();
        this.URL = "mongodb+srv://arthurbatistadev117_db_user:hfvePLfBrp3oHp17@devhouse.5xzsma1.mongodb.net/?retryWrites=true&w=majority&appName=DevHouse";
        this.database();
        this.middewares();
        this.routes();
    }
    middewares(){
        this.server.use(express.json());
    }
    routes(){
        this.server.use(routes);
    }
    database(){
        mongoose.connect(this.URL)
        .then(()=>{
            console.log('conexão bem sucedida');
        })
        .catch((e :Error) =>{
            console.log('Algo deu errado' + e);
        })
    }
}

export default new App().server;