import {ServiceType} from '@/enums/common.enum'
import {PaginationDto} from '@/models/pagination.dto'
import {Type} from 'class-transformer'
import {
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	Max,
	Min,
} from 'class-validator'

export class ListPlacesDto extends PaginationDto {
	@IsOptional()
	search?: string

	@IsEnum(ServiceType)
	@IsOptional()
	type?: ServiceType

	@IsOptional()
	distance?: number

	@Min(-90, {message: 'Latitude must be at least -90.'})
	@Max(90, {message: 'Latitude must be at most 90.'})
	@IsNotEmpty()
	@IsNumber()
	@Type(() => Number)
	lat: number

	@Min(-180, {message: 'Longitude must be at least -180.'})
	@Max(180, {message: 'Longitude must be at most 180.'})
	@IsNotEmpty()
	@IsNumber()
	@Type(() => Number)
	long: number
}

export class ListFavoritesDto extends PaginationDto {}
