import {MigrationInterface, QueryRunner} from 'typeorm'

export class CreateFavoriteTable1758602742889 implements MigrationInterface {
	name = 'CreateFavoriteTable1758602742889'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			'ALTER TABLE `places` ADD `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)',
		)
		await queryRunner.query(
			'ALTER TABLE `places` ADD `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)',
		)
		await queryRunner.query(
			'ALTER TABLE `users` ADD `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)',
		)
		await queryRunner.query(
			'ALTER TABLE `users` ADD `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)',
		)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query('ALTER TABLE `users` DROP COLUMN `updatedAt`')
		await queryRunner.query('ALTER TABLE `users` DROP COLUMN `createdAt`')
		await queryRunner.query('ALTER TABLE `places` DROP COLUMN `updatedAt`')
		await queryRunner.query('ALTER TABLE `places` DROP COLUMN `createdAt`')
	}
}
