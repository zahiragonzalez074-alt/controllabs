import { ICreateIncidentDTO } from '../dtos/incident.dto';

export interface Incident extends ICreateIncidentDTO {
  id: string;
}

export interface IncidentFilters {
  equipment_id?: string;
  estado?: string;
}

export interface IncidentRepository {
  create(input: ICreateIncidentDTO): Promise<Incident>;
  findAll(filters?: IncidentFilters): Promise<Incident[]>;
  findById(id: string): Promise<Incident | null>;
  updateStatus(id: string, estado: string): Promise<Incident | null>;
}