import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SendNotificationRequestDto {
  @IsEmail()
  @IsNotEmpty()
  recipient: string;

  @IsString()
  @IsNotEmpty()
  message: string;
}
