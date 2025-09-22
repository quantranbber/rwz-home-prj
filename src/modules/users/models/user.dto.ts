import {IsNotEmpty} from 'class-validator'

export class PasswordDto {
	@IsNotEmpty()
	// TODO: more validates
	password: string
}

export class ChangePasswordDto extends PasswordDto {
	@IsNotEmpty()
	// TODO: more validates
	verificationCode: string
}

export class UserRegistrationDto extends PasswordDto {
	@IsNotEmpty()
	username: string
}
