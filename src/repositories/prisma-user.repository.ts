import { User as PrismaUser, Prisma, PrismaClient } from '@prisma/client';
import { ICreateUserDTO } from '../dtos/User.dto';
import { DomainError } from '../errors/domain.error';
import {User, UserFilters, UserRepository} from './user.repository';

export class PrismaUserRepository implements UserRepository {
  constructor(private readonly database: PrismaClient) {}

  public async create(input: ICreateUserDTO): Promise<User> {
    try {
      const user = await this.database.user.create({
        data: {
          email: input.email,
          nombre: input.nombre,
          rol: input.rol,
          activo: input.activo
        }
      });
      return this.toDomain(user);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new DomainError(
          'CONFLICT',
          'El correo electrónico ya está registrado.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del usuario incumplen una restricción de la base de datos.'
        );
      }

      if (
        error instanceof Prisma.PrismaClientUnknownRequestError &&
        error.message.includes('code: "23514"') &&
        error.message.includes('users_rol_check')
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'El rol del usuario no está permitido.'
        );
      }
      throw error;
    }
  }

  public async findAll(filters: UserFilters = {}): Promise<User[]> {
    const users = await this.database.user.findMany({
      where: {
        rol: filters.rol,
        activo: filters.activo
      },
      orderBy: { createdAt: 'desc' }
    });
    return users.map((user) => this.toDomain(user));
  }

  public async findById(id: string): Promise<User | null> {
    const user = await this.database.user.findUnique({
      where: { id }
    });
    return user ? this.toDomain(user) : null;
  }

  public async update(
    id: string,
    input: Partial<ICreateUserDTO>
  ): Promise<User | null> {
    try {
      const user = await this.database.user.update({
        where: { id },
        data: {
          email: input.email,
          nombre: input.nombre,
          rol: input.rol,
          activo: input.activo
        }
      });
      return this.toDomain(user);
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
          'El correo electrónico ya está registrado.'
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2004'
      ) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del usuario incumplen una restricción de la base de datos.'
        );
      }
      throw error;
    }
  }

  public async delete(id: string): Promise<User | null> {
    return this.update(id, { activo: false });
  }

  private toDomain(user: PrismaUser): User {
    return {
      id: user.id,
      email: user.email,
      nombre: user.nombre,
      rol: user.rol,
      activo: user.activo
    };
  }
}