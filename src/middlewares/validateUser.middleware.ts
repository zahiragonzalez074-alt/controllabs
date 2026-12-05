import { Request, Response, NextFunction } from 'express';//importaciones basicas de un middleware
import { ICreateUserDTO } from '../dtos/User.dto';//interfaz dto

const isUuid = (value: unknown): value is string =>
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

const isCreateUserDTO = (value: unknown): value is ICreateUserDTO => {//metodo que afectua las tareas de validacion
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }

    const User = value as Record<string, unknown>;

    const allowedFields = new Set([
        'email',
        'nombre',
        'rol',
        'activo'
    ]);

    return (
        Object.keys(User).every((key) => allowedFields.has(key)) &&
        typeof User.email === 'string' && User.email.trim() !== '' &&
        typeof User.nombre === 'string' && User.nombre.trim() !== '' &&
        typeof User.rol === 'string' && User.rol.trim() !== '' &&
        typeof User.activo === 'boolean'
    );
};

export const validateUserPayload = ( //metodo central
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const body: unknown = req.body;
    if (!isCreateUserDTO(body)) {// si el metodo no pasa la validacion (es false) devuelve un error
        res.status(400).json({
            success: false,
            error: 'Datos del usuario inválidos.'
        });
        return;
    }
    next();//funcion  clave de el middleware la saber si la peticion pasa o no
};

export const validateUserIdParameter = (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): void => {
    const { id } = req.params;

    if (!isUuid(id)) {
        res.status(400).json({
            success: false,
            code: 'VALIDATION_ERROR',
            error: 'El identificador del usuario debe ser un UUID válido.'
        });
        return;
    }

    next();
};

export const validateUserSearchQuery = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const { rol, activo } = req.query;

    const isValidRol =
        rol === undefined ||
        typeof rol === 'string';

    const isValidActivo =
        activo === undefined ||
        activo === 'true' ||
        activo === 'false';

    if (!isValidRol || !isValidActivo) {
        res.status(400).json({
            success: false,
            code: 'VALIDATION_ERROR',
            error: 'Los filtros del usuario son inválidos.'
        });
        return;
    }

    next();
};