import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import UsuarioService from '../services/Usuario';
import { AuthRequest } from '../middleware/auth';
import { JsonWebTokenError } from 'jsonwebtoken';
import jwt, {SignOptions} from 'jsonwebtoken';
import { config } from '../config/config';
import Usuario from '../models/Usuario';

const createUsuario = async (req: Request, res: Response, next: NextFunction) => { // Es la funcion signup
   
    try {
        const savedUsuario = await UsuarioService.createUsuario(req.body);
        const token: string = jwt.sign({_id: savedUsuario._id}, config.jwt.accessSecret)
        return res.status(201).json(savedUsuario).header('auth-toke',token);
    } catch (error: any) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'El email ya está registrado' });
        }
        return res.status(500).json({ error });
    }
};

const readUsuario = async (req: Request, res: Response, next: NextFunction) => {
    const usuarioId = req.params.usuarioId;

    try {
        const usuario = await UsuarioService.getUsuario(usuarioId);
        return usuario ? res.status(200).json(usuario) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const usuarios = await UsuarioService.getAllUsuarios();
        return res.status(200).json(usuarios);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const updateUsuario = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const usuarioId = req.params.usuarioId;

    // Protección de recurso: solo puedes actualizarte a ti mismo
    if (req.user?.id !== usuarioId) {
        return res.status(403).json({ message: 'No tienes permiso para actualizar a otro usuario' });
    }

    try {
        const updatedUsuario = await UsuarioService.updateUsuario(usuarioId, req.body);
        return updatedUsuario ? res.status(201).json(updatedUsuario) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};


const deleteUsuario = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const usuarioId = req.params.usuarioId;

    // Protección de recurso: solo puedes borrarte a ti mismo
    if (req.user?.id !== usuarioId) {
        return res.status(403).json({ message: 'No tienes permiso para borrar a otro usuario' });
    }

    try {
        const usuario = await UsuarioService.deleteUsuario(usuarioId);
        return usuario ? res.status(201).json(usuario) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

export async function signIn(req: Request, res: Response, next: NextFunction) {

    const email = req.body.email;
    const user = await UsuarioService.getUserByEmail(email);
    if(!user) return res.status(400).json("Email not found");
    const isPasswordCorrect: boolean = await user.validatePassword(req.body.password);
    if(!isPasswordCorrect) return res.status(400).json("Password ain't correct");

    const token: string = jwt.sign({_id: user._id}, config.jwt.accessSecret, {expiresIn: 60*15}); // si utilizo config.jwt.expiresInAccess me da errores.
    return res.status(200).header('auth-token',token).json(user);
}

export default { createUsuario, readUsuario, readAll, updateUsuario, deleteUsuario, signIn };
