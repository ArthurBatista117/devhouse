"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _User = require('./models/User'); var _User2 = _interopRequireDefault(_User);


class SessionController {
    async store(req , res ){
        console.log(req.body);
        const { email } = req.body;

        const user = await _User2.default.create({email});

        return res.status(201).json(user);
    }
}

exports. default = new SessionController();