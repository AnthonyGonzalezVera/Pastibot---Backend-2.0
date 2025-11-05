import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Delete } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from './dto/update-user.dto';
import { CreatePatientDto } from './dto/create-patient.dto';

@Controller()
export class UsersController {
 constructor(private readonly usersService: UsersService) {}


 @Post('users')
 create(@Body() dto: CreateUserDto){
    return this.usersService.create(dto);
 }

 @Get('users/:id')
 findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
 }

 @Patch('users/:id')
 update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto){
    return this.usersService.update(id, dto);
 }

 @Post('patients')
   createPatient(@Body() dto: CreatePatientDto) {
    return this.usersService.createPatient(dto);
  }


  @Get('caregivers/:id/patients')
  listPatients(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.listPatientsOfCaregiver(id);
  }

  @Delete('patients/:id')
   deletePatient(@Param('id', ParseIntPipe) id: number) {
      return this.usersService.deletePtient(id);
   }


   @Delete('users/:id')
   deleteUser(@Param('id', ParseIntPipe) id: number) {
      return this.usersService.deleteUser(id);
   }
}