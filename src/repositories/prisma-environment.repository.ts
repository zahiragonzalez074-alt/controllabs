import { Room as PrismaRoom, Prisma, PrismaClient } from '@prisma/client';
import { ICreateEnvironmentDTO } from '../dtos/environment.dto';
import { DomainError } from '../errors/domain.error';
import {Environment, EnvironmentFilters, EnvironmentRepository} from './environment.repository';

export class PrismaEnvironmentRepository implements EnvironmentRepository {
  constructor(private readonly database: PrismaClient) {}

  public async create(input: ICreateEnvironmentDTO): Promise<Environment> {
    try {
      const environment = await this.database.room.create({
        data: {
          nombre: input.nombre,
          bloque: input.bloque,
          capacidadPcs: input.capacidad_pcs,
          estado: input.estado
        }
      });
      return this.toDomain(environment);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new DomainError(
          'CONFLICT',
          'El nombre del ambiente ya está registrado.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del ambiente incumplen una restricción de la base de datos.'
        );
      }

      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('rooms_capacidad_pcs_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'La capacidad de computadores del ambiente no es válida.'
        );
      }

      throw error;
    }
  }

  public async findAll(
    filters: EnvironmentFilters = {}
  ): Promise<Environment[]> {
    const environments = await this.database.room.findMany({
      where: {
        bloque: filters.bloque,
        estado: filters.estado
      },
      orderBy: { nombre: 'asc' }
    });
    return environments.map((environment) => this.toDomain(environment));
  }

  public async findById(id: string): Promise<Environment | null> {
    const environment = await this.database.room.findUnique({
      where: { id }
    });
    return environment ? this.toDomain(environment) : null;
  }

  public async update(
    id: string,
    input: Partial<ICreateEnvironmentDTO>
  ): Promise<Environment | null> {
    try {
      const environment = await this.database.room.update({
        where: { id },
        data: {
          nombre: input.nombre,
          bloque: input.bloque,
          capacidadPcs: input.capacidad_pcs,
          estado: input.estado
        }
      });
      return this.toDomain(environment);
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
          'El nombre del ambiente ya está registrado.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del ambiente incumplen una restricción de la base de datos.'
        );
      }

      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('rooms_capacidad_pcs_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'La capacidad de computadores del ambiente no es válida.'
        );
      }

      throw error;
    }
  }

  private toDomain(environment: PrismaRoom): Environment {
    return {
      id: environment.id,
      nombre: environment.nombre,
      bloque: environment.bloque,
      capacidad_pcs: environment.capacidadPcs,
      estado: environment.estado
    };
  }
}