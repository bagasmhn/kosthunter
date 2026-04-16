import { Module } from '@nestjs/common';
import { FasilitasService } from './fasilitas.service';
import { FasilitasController } from './fasilitas.controller';

@Module({
  providers: [FasilitasService],
  controllers: [FasilitasController]
})
export class FasilitasModule {}
