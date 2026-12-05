import { Request, Response, NextFunction } from 'express'; //importaciones basicas de un middleware
import { ICreateIncidentDTO } from '../dtos/incident.dto'; //interfaz dto

const isUuid = (value: unknown): value is string =>
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

const isCreateIncidentDTO = (value: unknown): value is ICreateIncidentDTO => { //metodo que efectua las tareas de validacion
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }

    const Incident = value as Record<string, unknown>;

    const allowedFields = new Set([
        'equipment_id',
        'reported_by',
        'descripcion',
        'prioridad',
        'estado'
    ]);

    return (
        Object.keys(Incident).every((key) => allowedFields.has(key)) &&
        isUuid(Incident.equipment_id) &&
        isUuid(Incident.reported_by) &&
        typeof Incident.descripcion === 'string' && Incident.descripcion.trim() !== '' &&
        typeof Incident.prioridad === 'string' && Incident.prioridad.trim() !== '' &&
        typeof Incident.estado === 'string' && Incident.estado.trim() !== ''
    );
};

export const validateIncidentPayload = ( //metodo central
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const body: unknown = req.body;

    if (!isCreateIncidentDTO(body)) { // si el metodo no pasa la validacion (es false) devuelve un error
        res.status(400).json({
            success: false,
            error: 'Datos de la incidencia inválidos.'
        });
        return;
    }

    next(); //funcion clave del middleware para saber si la peticion pasa o no
};

export const validateIncidentIdParameter = (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): void => {
    const { id } = req.params;

    const isPositiveBigInt =
        /^[1-9]\d*$/.test(id) &&
        id.length <= 19 &&
        BigInt(id) <= 9223372036854775807n;

    if (!isPositiveBigInt) {
        res.status(400).json({
            success: false,
            code: 'VALIDATION_ERROR',
            error: 'El identificador de la novedad debe ser un entero positivo.'
        });
        return;
    }

    next();
};

export const validateIncidentSearchQuery = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const { equipment_id, estado } = req.query;

    const isValidEquipmentId =
        equipment_id === undefined ||
        isUuid(equipment_id);

    const isValidEstado =
        estado === undefined ||
        typeof estado === 'string';

    if (!isValidEquipmentId || !isValidEstado) {
        res.status(400).json({
            success: false,
            code: 'VALIDATION_ERROR',
            error: 'Los filtros de la novedad son inválidos.'
        });
        return;
    }

    next();
};