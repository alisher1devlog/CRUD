import { Column, DataType, Model, Table } from 'sequelize-typescript';

interface StudentCreationAttrs {
  fullName: string;
  age: number;
  course: number;
}

@Table({ tableName: 'students' })
export class Student extends Model<Student, StudentCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  fullName: string;

  @Column({
    type: DataType.INTEGER,
  })
  age: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 1,
  })
  course: number;
}
