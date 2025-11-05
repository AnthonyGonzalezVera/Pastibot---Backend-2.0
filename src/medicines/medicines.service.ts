import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicinesDto } from './dto/update-medicine.dto';
import { CreateReminderDto } from './dto/create-reminder.dto';

@Injectable()
export class MedicinesService {
  constructor(private prisma: PrismaService) {}

  /** Crear un nuevo medicamento */
  async create(dto: CreateMedicineDto) {
    const data: Prisma.MedicineCreateInput = {
      name: dto.name,
      dosage: dto.dosage,
      stock: typeof dto.stock === 'number' ? dto.stock : 10, // valor por defecto
      qrData: dto.qrData ? (dto.qrData as Prisma.InputJsonValue) : undefined,
      patient: dto.patientId ? { connect: { id: dto.patientId } } : undefined,
      caregiver: dto.caregiverId ? { connect: { id: dto.caregiverId } } : undefined,
    };

    const created = await this.prisma.medicine.create({ data });
    return { message: `✅ Medicamento "${created.name}" creado correctamente`, data: created };
  }

  /** Listar medicamentos por paciente */
  async findByPatient(patientId: number) {
    return this.prisma.medicine.findMany({
      where: { patientId },
      include: { reminders: true },
      orderBy: { id: 'desc' },
    });
  }

  /** Editar un medicamento existente */
  async update(id: number, dto: UpdateMedicinesDto) {
    const existing = await this.prisma.medicine.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('❌ Medicamento no encontrado');

    const data: Prisma.MedicineUpdateInput = {
      name: dto.name ?? undefined,
      dosage: dto.dosage ?? undefined,
      stock: typeof dto.stock === 'number' ? dto.stock : undefined,
    };

    const updated = await this.prisma.medicine.update({
      where: { id },
      data,
    });

    return { message: `✏️ ${updated.name} actualizado correctamente`, data: updated };
  }

  /** Eliminar un medicamento (y sus recordatorios asociados) */
  async remove(id: number) {
    const med = await this.prisma.medicine.findUnique({ where: { id } });
    if (!med) throw new NotFoundException('❌ Medicamento no encontrado');

    await this.prisma.reminder.deleteMany({ where: { medicineId: id } });
    await this.prisma.medicine.delete({ where: { id } });

    return { message: `🗑️ ${med.name} eliminado correctamente` };
  }

  /** Agregar recordatorio asociado a medicamento */
  async addReminder(dto: CreateReminderDto) {
    const med = await this.prisma.medicine.findUnique({ where: { id: dto.medicineId } });
    if (!med) throw new NotFoundException('❌ Medicamento no encontrado');

    const data: Prisma.ReminderCreateInput = {
      time: dto.time ?? '08:00 AM',
      days: dto.days ?? '',
      label: dto.label ?? '',
      repeat: dto.repeat ?? true,
      medicine: { connect: { id: dto.medicineId } },
    };

    const created = await this.prisma.reminder.create({ data });
    return { message: `⏰ Recordatorio agregado para ${med.name}`, data: created };
  }

  /** Dispensar medicamento de forma manual */
  async dispenseNow(id: number) {
    const med = await this.prisma.medicine.findUnique({ where: { id } });
    if (!med) throw new NotFoundException('❌ Medicamento no encontrado');

    // Lógica simulada (luego aquí se integrará con el ESP32)
    return {
      success: true,
      message: `🤖 Dispensando ${med.name} desde dispensador (simulado)`,
    };
  }
}
