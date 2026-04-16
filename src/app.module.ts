import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { KosModule } from './kos/kos.module';
import { ReviewModule } from './review/review.module';
import { BookingModule } from './booking/booking.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { FasilitasModule } from './fasilitas/fasilitas.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath:
        process.env.NODE_ENV === 'production' ? '.env.production' : '.env',
    }), KosModule, ReviewModule, BookingModule, UserModule, AuthModule, PrismaModule, FasilitasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
