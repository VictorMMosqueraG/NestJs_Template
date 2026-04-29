export class GetUsersQuery {
  constructor(
    public readonly page: number,
    public readonly pageSize: number,
    public readonly sort?: string,
    public readonly order?: 'asc' | 'desc',
    public readonly name?: string,
    public readonly email?: string,
  ) {}
}
