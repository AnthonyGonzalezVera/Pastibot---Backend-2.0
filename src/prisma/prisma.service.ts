import { Injectable, OnModuleInit, OnModuleDestroy } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

    async onModuleInit() {
        await this.$connect();
        console.log('Conectado a la base de datos con Prisma');
    }

    async onModuleDestroy() {
        await this.$disconnect();
        console.log(" Conexion con la base de datos cerrada");
    }

}