import { ICreateUserDTO } from '../dtos/User.dto';
import { DomainError } from '../errors/domain.error';
import {User, UserFilters, UserRepository} from '../repositories/user.repository';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  public createUser(input: ICreateUserDTO): Promise<User> {
    return this.userRepository.create(input);
  }

  public getUsers(filters: UserFilters = {}): Promise<User[]> {
    return this.userRepository.findAll(filters);
  }

  public async getUserDetail(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un usuario con identificador ${id}.`
      );
    }

    return user;
  }

  public async updateUser(
    id: string,
    input: Partial<ICreateUserDTO>
  ): Promise<User> {
    const user = await this.userRepository.update(id, input);

    if (!user) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un usuario con identificador ${id}.`
      );
    }

    return user;
  }

  public async deleteUser(id: string): Promise<User> {
    const user = await this.userRepository.delete(id);

    if (!user) {
      throw new DomainError(
        'NOT_FOUND',
        `No existe un usuario con identificador ${id}.`
      );
    }

    return user;
  }
}