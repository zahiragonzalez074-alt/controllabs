import { ICreateEnvironmentDTO } from '../dtos/environment.dto';
import { DomainError } from '../errors/domain.error';
import {
  Environment,
  EnvironmentFilters,
  EnvironmentRepository
} from '../repositories/environment.repository';

export class EnvironmentService {
  constructor(
    private readonly environmentRepository: EnvironmentRepository
  ) {}

  public createEnvironment(
    input: ICreateEnvironmentDTO
  ): Promise<Environment> {
    return this.environmentRepository.create(input);
  }

  public getEnvironments(
    filters: EnvironmentFilters = {}
  ): Promise<Environment[]> {
    return this.environmentRepository.findAll(filters);
  }

  public async getEnvironmentDetail(
    id: string
  ): Promise<Environment> {
    const environment = await this.environmentRepository.findById(id);

    if (!environment) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un ambiente con identificador ${id}.`
      );
    }

    return environment;
  }

  public async updateEnvironment(
    id: string,
    input: Partial<ICreateEnvironmentDTO>
  ): Promise<Environment> {
    const environment = await this.environmentRepository.update(id, input);

    if (!environment) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un ambiente con identificador ${id}.`
      );
    }

    return environment;
  }
}