import { ICreateEquipmentDTO } from '../dtos/equipment.dto';
import { DomainError } from '../errors/domain.error';
import {Equipment, EquipmentFilters, EquipmentRepository} from '../repositories/equipment.repository';

export class EquipmentService {
  constructor(
    private readonly equipmentRepository: EquipmentRepository
  ) {}

  public createEquipment(
    input: ICreateEquipmentDTO
  ): Promise<Equipment> {
    return this.equipmentRepository.create(input);
  }

  public getEquipment(
    filters: EquipmentFilters = {}
  ): Promise<Equipment[]> {
    return this.equipmentRepository.findAll(filters);
  }

  public async getEquipmentDetail(
    id: string
  ): Promise<Equipment> {
    const equipment = await this.equipmentRepository.findById(id);

    if (!equipment) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un equipo con identificador ${id}.`
      );
    }

    return equipment;
  }

  public async updateEquipment(
    id: string,
    input: Pick<ICreateEquipmentDTO, 'estado'>
  ): Promise<Equipment> {
    if (typeof input.estado !== 'string' || !input.estado.trim()) {
      throw new DomainError(
        'VALIDATION_ERROR',
        'El estado del equipo es obligatorio.'
      );
    }

    const equipment = await this.equipmentRepository.update(id, input);

    if (!equipment) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un equipo con identificador ${id}.`
      );
    }

    return equipment;
  }
}