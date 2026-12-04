import { ICreateUserDTO } from '../dtos/User.dto';

export interface User extends ICreateUserDTO {
  id: string;
}

export interface UserFilters {
  rol?: string;
  activo?: boolean;
}

export interface UserRepository {
  create(input: ICreateUserDTO): Promise<User>;
  findAll(filters?: UserFilters): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  update(id: string, input: Partial<ICreateUserDTO>): Promise<User | null>;
  delete(id: string): Promise<User | null>;
}