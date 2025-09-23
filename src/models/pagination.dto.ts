import {Type} from 'class-transformer'
import {IsNumber, IsOptional} from 'class-validator'

export class PaginationDto {
	@IsOptional()
	@IsNumber()
	@Type(() => Number)
	limit = 10

	@IsOptional()
	@IsNumber()
	@Type(() => Number)
	page = 0
}
