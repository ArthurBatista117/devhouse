import { model, Schema } from "mongoose";

const UserSchema = new Schema({
    email: Schema.Types.String,
});

export default model('User', UserSchema)