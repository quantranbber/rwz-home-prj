import {
	CreateDateColumn,
	Entity,
	PrimaryGeneratedColumn,
	UpdateDateColumn,
} from 'typeorm'
import {v4 as uuidv4} from 'uuid'

@Entity()
export class BaseEntity {
	@PrimaryGeneratedColumn('uuid')
	id: string = uuidv4()

	@CreateDateColumn({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP(6)'})
	createdAt: Date

	@UpdateDateColumn({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP(6)'})
	updatedAt: Date

	// @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
	// deletedAt: Date
}
