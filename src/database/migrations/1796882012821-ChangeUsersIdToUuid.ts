import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUsersIdToUuid1796882012821 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1. Crear una nueva columna UUID temporal.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      ADD [NewId] UNIQUEIDENTIFIER NULL;
    `);

    // 2. Asignar un UUID a cada usuario existente.
    await queryRunner.query(`
      UPDATE [dbo].[USERS]
      SET [NewId] = NEWID();
    `);

    // 3. Hacer obligatoria la nueva columna.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      ALTER COLUMN [NewId] UNIQUEIDENTIFIER NOT NULL;
    `);

    // 4. Eliminar la Primary Key anterior.
    await queryRunner.query(`
  DECLARE @ConstraintName NVARCHAR(128);

  SELECT @ConstraintName = [name]
  FROM sys.key_constraints
  WHERE [parent_object_id] = OBJECT_ID('dbo.USERS')
    AND [type] = 'PK';

  IF @ConstraintName IS NOT NULL
  BEGIN
    DECLARE @SQL NVARCHAR(MAX);

    SET @SQL = N'ALTER TABLE [dbo].[USERS] DROP CONSTRAINT '
      + QUOTENAME(@ConstraintName);

    EXEC sp_executesql @SQL;
  END;
`);

    // 5. Eliminar la columna Id anterior (INT IDENTITY).
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      DROP COLUMN [Id];
    `);

    // 6. Renombrar NewId a Id.
    await queryRunner.query(`
      EXEC sp_rename
        'dbo.USERS.NewId',
        'Id',
        'COLUMN';
    `);

    // 7. Establecer la nueva Primary Key.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      ADD CONSTRAINT [PK_USERS]
      PRIMARY KEY ([Id]);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // 1. Eliminar la Primary Key UUID.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      DROP CONSTRAINT [PK_USERS];
    `);

    // 2. Crear una nueva columna INT IDENTITY.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      ADD [OldId] INT IDENTITY(1,1) NOT NULL;
    `);

    // 3. Eliminar la columna UUID.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      DROP COLUMN [Id];
    `);

    // 4. Recuperar el nombre Id.
    await queryRunner.query(`
      EXEC sp_rename
        'dbo.USERS.OldId',
        'Id',
        'COLUMN';
    `);

    // 5. Restaurar la Primary Key.
    await queryRunner.query(`
      ALTER TABLE [dbo].[USERS]
      ADD CONSTRAINT [PK_USERS]
      PRIMARY KEY ([Id]);
    `);
  }
}
