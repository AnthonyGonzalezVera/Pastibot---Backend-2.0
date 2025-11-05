import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { MedicinesService } from './medicines.service';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicinesDto } from './dto/update-medicine.dto';
import { CreateReminderDto } from './dto/create-reminder.dto';

@Controller()
export class MedicinesController {
  constructor(private readonly service: MedicinesService) {}

  @Post('medicines')
  create(@Body() dto: CreateMedicineDto) {
    return this.service.create(dto);
  }

  @Get('patients/:id/medicines')
  byPatient(@Param('id', ParseIntPipe) id: number) {
    return this.service.findByPatient(id);
  }

  @Patch('medicines/:id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMedicinesDto) {
    return this.service.update(id, dto);
  }

  @Delete('medicines/:id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Post('medicines/:id/reminders')
  addReminder(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Omit<CreateReminderDto, 'medicineId'>,
  ) {
    return this.service.addReminder({ ...body, medicineId: id });
  }

  @Post('medicines/:id/dispense-now')
  dispense(@Param('id', ParseIntPipe) id: number) {
    return this.service.dispenseNow(id);
  }
}
