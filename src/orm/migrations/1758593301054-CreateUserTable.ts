import {MigrationInterface, QueryRunner} from 'typeorm'

export class CreateUserTable1758593301054 implements MigrationInterface {
	name = 'CreateUserTable1758593301054'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			'CREATE TABLE `users` (`id` varchar(36) NOT NULL, `username` varchar(50) NOT NULL, `password` varchar(255) NOT NULL, `verificationCode` varchar(4) NULL, `verificationExpiredAt` datetime NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB',
		)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query('DROP TABLE `users`')
	}
}
