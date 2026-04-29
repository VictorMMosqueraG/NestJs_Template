export class User {
  constructor(
    readonly id: string,
    readonly name: string,
    readonly email: string,
    readonly isActive: boolean,
    readonly createdAt: Date,
    readonly updatedAt: Date,
    readonly deletedAt?: Date,
  ) {}
}
