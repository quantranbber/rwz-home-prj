import {MigrationInterface, QueryRunner} from 'typeorm'

export class CreatePlaceTable1758594636255 implements MigrationInterface {
	name = 'CreatePlaceTable1758594636255'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			'CREATE TABLE `places` (`id` varchar(36) NOT NULL, `name` varchar(50) NOT NULL, `type` varchar(20) NOT NULL, `location` point NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB',
		)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query('DROP TABLE `places`')
	}
}
