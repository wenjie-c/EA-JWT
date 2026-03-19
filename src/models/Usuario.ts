import mongoose, { Document, Schema } from 'mongoose';
import {Role} from './JwtPayload';

import bcrypt from 'bcryptjs';

export interface IUsuario {
    name: string;
    email: string;
    password: string;
    organizacion: mongoose.Types.ObjectId | string;
    role: string;
    validatePassword(password: string) : Promise<boolean>;
}

export interface IUsuarioModel extends IUsuario, Document {}

const UsuarioSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        organizacion: { type: Schema.Types.ObjectId, required: true, ref: 'Organizacion' },
        role: {type: String, required: true, enum: ['User', 'Admin'], default: 'User'}
    },
    {
        timestamps: true,
        versionKey: false
    }
);

UsuarioSchema.pre<IUsuarioModel>('save', async function (next) { // supongo que esto es un hook
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error: any) {
        next(error);
    }
});

UsuarioSchema.methods.validatePassword = async function(thePassword: string) : Promise<Boolean>{
    return await bcrypt.compare(thePassword, this.password);
};

export default mongoose.model<IUsuarioModel>('Usuario', UsuarioSchema);


