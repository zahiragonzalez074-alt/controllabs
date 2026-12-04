import { ICreateEquipmentDTO } from '../dtos/equipment.dto';

export interface Equipment extends ICreateEquipmentDTO {
  id: string;
}

export interface EquipmentFilters {
  room_id?: string;
}

export interface EquipmentRepository {
  create(input: ICreateEquipmentDTO): Promise<Equipment>;
  findAll(filters?: EquipmentFilters): Promise<Equipment[]>;
  findById(id: string): Promise<Equipment | null>;
  update(id: string, input: Partial<ICreateEquipmentDTO>): Promise<Equipment | null>;
}