import { ICreateIncidentDTO } from '../dtos/incident.dto';
import { DomainError } from '../errors/domain.error';
import {
  Incident,
  IncidentFilters,
  IncidentRepository
} from '../repositories/incident.repository';

export class IncidentService {
  constructor(
    private readonly incidentRepository: IncidentRepository
  ) {}

  public createIncident(
    input: ICreateIncidentDTO
  ): Promise<Incident> {
    return this.incidentRepository.create(input);
  }

  public getIncidents(
    filters: IncidentFilters = {}
  ): Promise<Incident[]> {
    return this.incidentRepository.findAll(filters);
  }

  public async getIncidentDetail(
    id: string
  ): Promise<Incident> {
    const incident = await this.incidentRepository.findById(id);

    if (!incident) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe una novedad con identificador ${id}.`
      );
    }

    return incident;
  }

  public async updateIncidentStatus(
    id: string,
    estado: string
  ): Promise<Incident> {
    if (typeof estado !== 'string' || !estado.trim()) {
      throw new DomainError(
        'VALIDATION_ERROR',
        'El estado de la novedad es obligatorio.'
      );
    }

    const incident = await this.incidentRepository.updateStatus(id, estado);

    if (!incident) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe una novedad con identificador ${id}.`
      );
    }

    return incident;
  }
}