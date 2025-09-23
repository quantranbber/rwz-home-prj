import {MigrationInterface, QueryRunner} from 'typeorm'

export class SeedPlaceTable1758594732625 implements MigrationInterface {
	name = 'SeedPlaceTable1758594732625'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
            INSERT INTO places (id, name, type, location)
            VALUES
            (UUID(), 'Trạm xăng Petrolimex - Xã Đàn', 'GAS_STATION', ST_GeomFromText('POINT(21.010225 105.836078)', 4326)),
            (UUID(), 'Trạm xăng Petrolimex - Láng Hạ', 'GAS_STATION', ST_GeomFromText('POINT(21.015297 105.817791)', 4326)),

            (UUID(), 'Siêu thị WinMart - Tây Sơn', 'SUPERMARKET', ST_GeomFromText('POINT(21.004379 105.823749)', 4326)),
            (UUID(), 'Siêu thị Co.opmart Hà Nội', 'SUPERMARKET', ST_GeomFromText('POINT(21.009258 105.831907)', 4326)),

            (UUID(), 'Thư viện Quốc gia Việt Nam', 'LIBRARY', ST_GeomFromText('POINT(21.028148 105.839561)', 4326)),
            (UUID(), 'Thư viện Đại học Công Đoàn', 'LIBRARY', ST_GeomFromText('POINT(21.003703 105.827223)', 4326)),

            (UUID(), 'Trường Đại học Thủy Lợi', 'UNIVERSITY', ST_GeomFromText('POINT(21.004980 105.827190)', 4326)),
            (UUID(), 'Trường Đại học Công Đoàn', 'UNIVERSITY', ST_GeomFromText('POINT(21.004105 105.826733)', 4326)),
            (UUID(), 'Trường Đại học Ngoại Thương', 'UNIVERSITY', ST_GeomFromText('POINT(21.022729 105.800365)', 4326));
        `)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query('DELETE FROM TABLE `places` WHERE 1=1')
	}
}
