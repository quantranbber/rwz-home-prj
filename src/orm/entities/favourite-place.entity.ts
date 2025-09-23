import {Column, Entity} from 'typeorm'
import {BaseEntity} from './base.entity'

@Entity({name: 'favourite_places'})
export class FavouritePlaceEntity extends BaseEntity {
	@Column()
	userId: string

	@Column()
	placeId: string
}
