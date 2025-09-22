import {Column, Entity} from 'typeorm'
import {BaseEntity} from './base.entity'

@Entity({name: 'users'})
export class UserEntity extends BaseEntity {
	@Column({length: 50, unique: true})
	username: string

	@Column()
	password: string

	@Column({type: 'varchar', length: 4, nullable: true})
	verificationCode?: string

	@Column({nullable: true})
	verificationExpiredAt?: Date
}
