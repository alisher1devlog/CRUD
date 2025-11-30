import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentService {
  constructor(@InjectModel(Student) private studentRepo: typeof Student) {}

  async create(createStudentDto: CreateStudentDto) {
    const newStudent = await this.studentRepo.create(createStudentDto);
    return newStudent;
  }

  async findAll() {
    const students = await this.studentRepo.findAll();
    return students;
  }

  async findOne(id: number) {
    const student = await this.studentRepo.findByPk(id);
    return student;
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    const updatedStudent = await this.studentRepo.update(updateStudentDto, {
      where: { id },
      returning: true,
    });
    return updatedStudent;
  }

  async remove(id: number) {
    return await this.studentRepo.destroy({ where: { id } });
  }
}
