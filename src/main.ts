import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { RpcExceptionFilter } from './common/filters/rpc-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new RpcExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();