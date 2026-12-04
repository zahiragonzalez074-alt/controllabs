import { NextFunction, Request, Response } from 'express';
import { environmentService } from '../container';
import { ICreateEnvironmentDTO } from '../dtos/environment.dto';

export class environmentController {
  public static createEnvironment = async (
    req: Request<Record<string, string>, unknown, ICreateEnvironmentDTO>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const environment = await environmentService.createEnvironment(req.body);
      res.status(201).json({ success: true, data: environment });
    } catch (error) {
      next(error);
    }
  };

  public static getEnvironments = async (
    req: Request<
      Record<string, string>,
      unknown,
      unknown,
      { bloque?: string; estado?: string }
    >,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const environments = await environmentService.getEnvironments({
        bloque: req.query.bloque,
        estado: req.query.estado
      });
      res.status(200).json({ success: true, data: environments });
    } catch (error) {
      next(error);
    }
  };

  public static updateEnvironment = async (
    req: Request<{ id: string }, unknown, Partial<ICreateEnvironmentDTO>>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const environment = await environmentService.updateEnvironment(
        req.params.id,
        req.body
      );
      res.status(200).json({ success: true, data: environment });
    } catch (error) {
      next(error);
    }
  };
}