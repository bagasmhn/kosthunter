import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { PdfService } from './pdf.services';

@Module({
  controllers: [BookingController],
  providers: [BookingService, PdfService],
})
export class BookingModule {}