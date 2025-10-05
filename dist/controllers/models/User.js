"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _mongoose = require('mongoose');

const UserSchema = new (0, _mongoose.Schema)({
    email: _mongoose.Schema.Types.String,
});

exports. default = _mongoose.model.call(void 0, 'User', UserSchema)