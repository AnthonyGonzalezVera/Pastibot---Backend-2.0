import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreatePatientDto } from './dto/create-patient.dto';
import { asyncWrapProviders } from 'async_hooks';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  
  async create(dto: CreateUserDto) {
    return this.prisma.user.create({ data: dto });
  }

  
  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  
  async update(id: number, dto: UpdateUserDto) {
    return this.prisma.user.update({ where: { id }, data: dto });
  }

 
  async createPatient(dto: CreatePatientDto) {
    return this.prisma.patient.create({
      data: {
        name: dto.name,
        email: dto.email,
        gender: dto.gender,
        bio: dto.bio ?? '',
        caregiver: dto.caregiverId
          ? { connect: { id: dto.caregiverId } }
          : undefined,
      },
    });
  }

  async listPatientsOfCaregiver(caregiverId: number) {
    const caregiver = await this.prisma.user.findUnique({ where: { id: caregiverId } });
    if (!caregiver) throw new NotFoundException('Cuidador no encontrado');
    return this.prisma.patient.findMany({
      where: { caregiverId },
      orderBy: { id: 'desc' },
    });
  }

  async deletePtient(id: number) {
    const patient = await this.prisma.patient.findUnique({ where: { id }});
    if (!patient) throw new NotFoundException('Paciente no encontrado');

    await this.prisma.patient.delete({ where: { id }});
    return { message: `Paciente ${patient.name} eliminado correctamente` };
  }


  async deleteUser(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id }});
    if (!user) throw new NotFoundException('Usuario no encontrado');

    await this.prisma.patient.deleteMany({
      where: { caregiverId: id},
    });

    await this.prisma.user.delete({ where: { id }});
    return { message: `Usuario ${user.name} eliminado correctamente` };
  }
}
