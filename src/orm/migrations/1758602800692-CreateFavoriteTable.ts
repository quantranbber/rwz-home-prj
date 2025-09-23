import {MigrationInterface, QueryRunner} from 'typeorm'

export class CreateFavoriteTable1758602800692 implements MigrationInterface {
	name = 'CreateFavoriteTable1758602800692'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			'CREATE TABLE `favourite_places` (`id` varchar(36) NOT NULL, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `userId` varchar(255) NOT NULL, `placeId` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB',
		)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query('DROP TABLE `favourite_places`')
	}
}
