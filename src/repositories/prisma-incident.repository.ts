import { Incident as PrismaIncident, Prisma, PrismaClient } from '@prisma/client';
import { ICreateIncidentDTO } from '../dtos/incident.dto';
import { DomainError } from '../errors/domain.error';
import {Incident, IncidentFilters, IncidentRepository} from './incident.repository';

export class PrismaIncidentRepository implements IncidentRepository {
  constructor(private readonly database: PrismaClient) {}

  public async create(input: ICreateIncidentDTO): Promise<Incident> {
    try {
      const incident = await this.database.incident.create({
        data: {
          equipmentId: input.equipment_id,
          reportedBy: input.reported_by,
          descripcion: input.descripcion,
          prioridad: input.prioridad,
          estado: input.estado
        }
      });
      return this.toDomain(incident);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El equipo o el usuario indicado no existe.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos de la novedad incumplen una restricción de la base de datos.'
        );
      }
      throw error;
    }
  }

  public async findAll(
    filters: IncidentFilters = {}
  ): Promise<Incident[]> {
    const incidents = await this.database.incident.findMany({
      where: {
        equipmentId: filters.equipment_id,
        estado: filters.estado
      },
      orderBy: { createdAt: 'desc' }
    });
    return incidents.map((incident) => this.toDomain(incident));
  }

  public async findById(id: string): Promise<Incident | null> {
    const incident = await this.database.incident.findUnique({
      where: { id: BigInt(id) }
    });
    return incident ? this.toDomain(incident) : null;
  }

  public async updateStatus(
    id: string,
    estado: string
  ): Promise<Incident | null> {
    try {
      const incident = await this.database.incident.update({
        where: { id: BigInt(id) },
        data: { estado }
      });
      return this.toDomain(incident);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        return null;
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El estado de la novedad incumple una restricción de la base de datos.'
        );
      }
      throw error;
    }
  }

  private toDomain(incident: PrismaIncident): Incident {
    return {
      id: incident.id.toString(),
      equipment_id: incident.equipmentId,
      reported_by: incident.reportedBy,
      descripcion: incident.descripcion,
      prioridad: incident.prioridad,
      estado: incident.estado
    };
  }
}