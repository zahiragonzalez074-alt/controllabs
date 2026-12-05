import { Equipment as PrismaEquipment, Prisma, PrismaClient } from '@prisma/client';
import { ICreateEquipmentDTO } from '../dtos/equipment.dto';
import { DomainError } from '../errors/domain.error';
import {Equipment, EquipmentFilters, EquipmentRepository} from './equipment.repository';

export class PrismaEquipmentRepository implements EquipmentRepository {
  constructor(private readonly database: PrismaClient) {}

  public async create(input: ICreateEquipmentDTO): Promise<Equipment> {
    try {
      const equipment = await this.database.equipment.create({
        data: {
          placaSena: input.placa_sena,
          codigoActivo: input.codigo_activo,
          tipo: input.tipo,
          roomId: input.room_id,
          estado: input.estado
        }
      });
      return this.toDomain(equipment);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new DomainError(
          'CONFLICT',
          'La placa SENA o el código del activo ya están registrados.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El ambiente indicado no existe.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del equipo incumplen una restricción de la base de datos.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('equipment_tipo_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El tipo del equipo no está permitido.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('equipment_estado_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El estado del equipo no está permitido.'
        );
      }
      throw error;
    }
  }

  public async findAll(
    filters: EquipmentFilters = {}
  ): Promise<Equipment[]> {
    const equipment = await this.database.equipment.findMany({
      where: filters.room_id ? { roomId: filters.room_id } : undefined,
      orderBy: { placaSena: 'asc' }
    });
    return equipment.map((item) => this.toDomain(item));
  }

  public async findById(id: string): Promise<Equipment | null> {
    const equipment = await this.database.equipment.findUnique({
      where: { id }
    });
    return equipment ? this.toDomain(equipment) : null;
  }

  public async update(
    id: string,
    input: Partial<ICreateEquipmentDTO>
  ): Promise<Equipment | null> {
    try {
      const equipment = await this.database.equipment.update({
        where: { id },
        data: {
          placaSena: input.placa_sena,
          codigoActivo: input.codigo_activo,
          tipo: input.tipo,
          roomId: input.room_id,
          estado: input.estado
        }
      });
      return this.toDomain(equipment);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        return null;
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new DomainError(
          'CONFLICT',
          'La placa SENA o el código del activo ya están registrados.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El ambiente indicado no existe.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del equipo incumplen una restricción de la base de datos.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('equipment_tipo_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El tipo del equipo no está permitido.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('equipment_estado_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El estado del equipo no está permitido.'
        );
      }
      throw error;
    }
  }

  private toDomain(equipment: PrismaEquipment): Equipment {
    return {
      id: equipment.id,
      placa_sena: equipment.placaSena,
      codigo_activo: equipment.codigoActivo,
      tipo: equipment.tipo,
      room_id: equipment.roomId,
      estado: equipment.estado
    };
  }
}