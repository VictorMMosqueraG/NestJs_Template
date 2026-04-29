import { type UpdateUserDto } from '../dtos/update-user.dto.js';
export declare class UpdateUserCommand {
    readonly id: string;
    readonly dto: UpdateUserDto;
    constructor(id: string, dto: UpdateUserDto);
}
