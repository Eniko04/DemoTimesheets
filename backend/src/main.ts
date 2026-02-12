import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  
  app.enableCors({
    origin: 'http://localhost:5173', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  

  app.useGlobalPipes(new ValidationPipe({  // Нужно за да се валидират входящите данни
    whitelist: true, // Премахва всички полета, които не са декорирани с валидиращи декоратори
    forbidNonWhitelisted: true, // Ако има полета, които не са декорирани, ще върне грешка вместо да ги премахне
    transform: true, // питва да преобразува типове (например "true" към true, "5" към 5).
  } 
  ));

  await app.listen(process.env.PORT ?? 3001);

  
}
bootstrap();