import { Column, DataType, Model, Table } from 'sequelize-typescript';

interface TeacherCreationAttrs {
  fullName: string;
  subject: string;
  experience: number;
}

@Table({ tableName: 'teachers' })
export class Teacher extends Model<Teacher, TeacherCreationAttrs> {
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
    type: DataType.STRING,
  })
  subject: string;

  @Column({
    type: DataType.INTEGER,
  })
  experience: number;
}
