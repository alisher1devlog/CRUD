import { Injectable } from '@nestjs/common';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Teacher } from './entities/teacher.entity';

@Injectable()
export class TeachersService {
  constructor(@InjectModel(Teacher) private teacherRepo: typeof Teacher) {}

  async create(createTeacherDto: CreateTeacherDto) {
    const newTeacher = await this.teacherRepo.create(createTeacherDto);
    return newTeacher;
  }

  async findAll() {
    return await this.teacherRepo.findAll();
  }

  async findOne(id: number) {
    return await this.teacherRepo.findByPk(id);
  }

  async update(id: number, updateTeacherDto: UpdateTeacherDto) {
    const teacher = await this.teacherRepo.update(updateTeacherDto, {
      where: { id },
      returning: true,
    });
    return teacher;
  }

  async remove(id: number) {
    return await this.teacherRepo.destroy({ where: { id } });
  }
}
