import { Request, Response, NextFunction } from 'express';//importaciones basicas de un middleware
import { ICreateEnvironmentDTO} from '../dtos/environment.dto';//interfaz dto

const isUuid = (value: unknown): value is string =>
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

const isCreateEnvironmentDTO = (value: unknown): value is ICreateEnvironmentDTO => { //metodo que efectua las tareas de validacion
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }

    const Environment = value as Record<string, unknown>;

    const allowedFields = new Set([
        'nombre',
        'bloque',
        'capacidad_pcs',
        'estado'
    ]);

    return (
        Object.keys(Environment).every((key) => allowedFields.has(key)) &&
        typeof Environment.nombre === 'string' && Environment.nombre.trim() !== '' &&
        typeof Environment.bloque === 'string' && Environment.bloque.trim() !== '' &&
        typeof Environment.capacidad_pcs === 'number' && Number.isInteger(Environment.capacidad_pcs) &&
        typeof Environment.estado === 'string' && Environment.estado.trim() !== ''
    );
};

export const validateEnvironmentPayload = ( //metodo central
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const body: unknown = req.body;

    if (!isCreateEnvironmentDTO(body)) { // si el metodo no pasa la validacion (es false) devuelve un error
        res.status(400).json({
            success: false,
            error: 'Datos del ambiente inválidos.'
        });
        return;
    }

    next(); //funcion clave del middleware para saber si la peticion pasa o no
};

export const validateEnvironmentIdParameter = (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): void => {
    const { id } = req.params;

    if (!isUuid(id)) {
        res.status(400).json({
            success: false,
            code: 'VALIDATION_ERROR',
            error: 'El identificador del ambiente debe ser un UUID válido.'
        });
        return;
    }

    next();
};

export const validateEnvironmentSearchQuery = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const { bloque, estado } = req.query;

    const isValidBloque =
        bloque === undefined ||
        typeof bloque === 'string';

    const isValidEstado =
        estado === undefined ||
        typeof estado === 'string';

    if (!isValidBloque || !isValidEstado) {
        res.status(400).json({
            success: false,
            code: 'VALIDATION_ERROR',
            error: 'Los filtros del ambiente son inválidos.'
        });
        return;
    }

    next();
};