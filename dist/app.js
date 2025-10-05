"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _express = require('express'); var _express2 = _interopRequireDefault(_express);
var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);
var _routesjs = require('./routes.js'); var _routesjs2 = _interopRequireDefault(_routesjs);

class App {
    
    
    constructor(){
        this.server = _express2.default.call(void 0, );
        this.URL = "mongodb+srv://arthurbatistadev117_db_user:hfvePLfBrp3oHp17@devhouse.5xzsma1.mongodb.net/?retryWrites=true&w=majority&appName=DevHouse";
        this.database();
        this.middewares();
        this.routes();
    }
    middewares(){
        this.server.use(_express2.default.json());
    }
    routes(){
        this.server.use(_routesjs2.default);
    }
    database(){
        _mongoose2.default.connect(this.URL)
        .then(()=>{
            console.log('conexão bem sucedida');
        })
        .catch((e ) =>{
            console.log('Algo deu errado' + e);
        })
    }
}

exports. default = new App().server;