import { ICreateEnvironmentDTO } from '../dtos/environment.dto';

export interface Environment extends ICreateEnvironmentDTO {
  id: string;
}

export interface EnvironmentFilters {
  bloque?: string;
  estado?: string;
}

export interface EnvironmentRepository {
  create(input: ICreateEnvironmentDTO): Promise<Environment>;
  findAll(filters?: EnvironmentFilters): Promise<Environment[]>;
  findById(id: string): Promise<Environment | null>;
  update(id: string, input: Partial<ICreateEnvironmentDTO>): Promise<Environment | null>;
}