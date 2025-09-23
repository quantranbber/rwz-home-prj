import {ServiceType} from '@/enums/common.enum'
import {Column, Entity} from 'typeorm'
import {BaseEntity} from './base.entity'

@Entity({name: 'places'})
export class PlaceEntity extends BaseEntity {
	@Column({length: 50})
	name: string

	@Column({length: 20})
	type: ServiceType

	@Column({
		type: 'point',
		spatialFeatureType: 'Point',
		srid: 4326,
		nullable: false,
	})
	location: string
}
