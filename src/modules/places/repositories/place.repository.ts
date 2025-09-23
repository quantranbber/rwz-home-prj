import {AppDataSource} from '@/configs/database.config'
import {FavouritePlaceEntity} from '@/orm/entities/favourite-place.entity'
import {PlaceEntity} from '@/orm/entities/place.entity'
import {Repository} from 'typeorm'
import {ListFavoritesDto, ListPlacesDto} from '../models/place.model'

export class PlaceRepository {
	private repository: Repository<PlaceEntity>
	private favouriteRepository: Repository<FavouritePlaceEntity>

	constructor() {
		this.repository = AppDataSource.getRepository(PlaceEntity)
		this.favouriteRepository = AppDataSource.getRepository(FavouritePlaceEntity)
	}

	getBaseListPlacesQb(dto: ListPlacesDto) {
		const qb = this.repository.createQueryBuilder('place')
		if (dto.distance) {
			qb.andWhere(
				`(ST_Distance_Sphere(location, ST_GeomFromText('POINT(:lat :long)', 4326)) / 1000) <= :distance`,
				{lat: dto.lat, long: dto.long, distance: dto.distance},
			)
		}

		if (dto.search) {
			qb.andWhere('(lower(name) like :search or lower(type) like :search)', {
				search: `%${dto.search}%`,
			})
		}

		if (dto.type) {
			qb.andWhere('type = :type', {
				type: dto.type,
			})
		}

		return qb
	}

	async listPlaces(userId: string, dto: ListPlacesDto) {
		const qb = this.getBaseListPlacesQb(dto)
			.select('place.id', 'id')
			.addSelect('place.name', 'name')
			.addSelect('place.type', 'type')
			.addSelect('ST_AsText(location)', 'location')
			.addSelect(
				`ST_Distance_Sphere(location, ST_GeomFromText('POINT(:lat :long)', 4326))`,
				'distanceMeters',
			)
			.addSelect(
				'case when fav.id is not null then true else false end',
				'isFavourite',
			)
			.orderBy('distanceMeters', 'ASC')
			.leftJoin(
				FavouritePlaceEntity,
				'fav',
				'fav.placeId = place.id and fav.userId = :userId',
				{userId},
			)
			.setParameters({
				lat: dto.lat,
				long: dto.long,
			})
			.limit(dto.limit)
			.offset(dto.limit * dto.page)
		const countQb = this.getBaseListPlacesQb(dto).select('count(1)', 'cnt')

		const [items, count] = await Promise.all([
			qb.getRawMany(),
			countQb.getRawOne(),
		])

		return {
			items: items || [],
			totalItems: count ? +count?.cnt : 0,
		}
	}

	async listFavourites(userId: string, dto: ListFavoritesDto) {
		const qb = this.repository
			.createQueryBuilder('place')
			.select('place.id', 'id')
			.addSelect('place.name', 'name')
			.addSelect('place.type', 'type')
			.addSelect('ST_AsText(location)', 'location')
			.innerJoin(
				FavouritePlaceEntity,
				'fav',
				'fav.placeId = place.id and fav.userId = :userId',
				{userId},
			)
			.orderBy('place.createdAt', 'DESC')
			.limit(dto.limit)
			.offset(dto.limit * dto.page)
		const countQb = this.repository
			.createQueryBuilder('place')
			.select('count(1)', 'cnt')
			.innerJoin(
				FavouritePlaceEntity,
				'fav',
				'fav.placeId = place.id and fav.userId = :userId',
				{userId},
			)

		const [items, count] = await Promise.all([
			qb.getRawMany(),
			countQb.getRawOne(),
		])

		return {
			items: items || [],
			totalItems: count ? +count?.cnt : 0,
		}
	}

	async checkExistFavourite(userId: string, placeId: string) {
		return this.favouriteRepository.existsBy({userId, placeId})
	}

	async saveFavourite(userId: string, placeId: string) {
		return this.favouriteRepository.save({userId, placeId})
	}

	async checkExistById(id: string) {
		return this.repository.existsBy({id})
	}
}
