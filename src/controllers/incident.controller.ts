import { NextFunction, Request, Response } from 'express';
import { incidentService } from '../container';
import { ICreateIncidentDTO } from '../dtos/incident.dto';

export class IncidentController {
  public static createIncident = async (
    req: Request<Record<string, string>, unknown, ICreateIncidentDTO>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const incident = await incidentService.createIncident(req.body);
      res.status(201).json({ success: true, data: incident });
    } catch (error) {
      next(error);
    }
  };

  public static getIncidents = async (
    req: Request<
      Record<string, string>,
      unknown,
      unknown,
      { equipment_id?: string; estado?: string }
    >,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const incidents = await incidentService.getIncidents({
        equipment_id: req.query.equipment_id,
        estado: req.query.estado
      });
      res.status(200).json({ success: true, data: incidents });
    } catch (error) {
      next(error);
    }
  };

  public static updateIncidentStatus = async (
    req: Request<
      { id: string },
      unknown,
      Pick<ICreateIncidentDTO, 'estado'>
    >,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const incident = await incidentService.updateIncidentStatus(
        req.params.id,
        req.body.estado
      );
      res.status(200).json({ success: true, data: incident });
    } catch (error) {
      next(error);
    }
  };
}