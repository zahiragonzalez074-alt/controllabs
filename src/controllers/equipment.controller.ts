import { NextFunction, Request, Response } from 'express';
import { equipmentService } from '../container';
import { ICreateEquipmentDTO } from '../dtos/equipment.dto';

export class EquipmentController {
  public static createEquipment = async (
    req: Request<Record<string, string>, unknown, ICreateEquipmentDTO>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const equipment = await equipmentService.createEquipment(req.body);
      res.status(201).json({ success: true, data: equipment });
    } catch (error) {
      next(error);
    }
  };

  public static getAllEquipment = async (
    req: Request<
      Record<string, string>,
      unknown,
      unknown,
      { room_id?: string }
    >,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const equipment = await equipmentService.getEquipment({
        room_id: req.query.room_id
      });
      res.status(200).json({ success: true, data: equipment });
    } catch (error) {
      next(error);
    }
  };

  public static updateEquipment = async (
    req: Request<
      { id: string },
      unknown,
      Pick<ICreateEquipmentDTO, 'estado'>
    >,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const equipment = await equipmentService.updateEquipment(
        req.params.id,
        req.body
      );
      res.status(200).json({ success: true, data: equipment });
    } catch (error) {
      next(error);
    }
  };
}