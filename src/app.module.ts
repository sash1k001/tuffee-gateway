import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { CatalogClientModule } from './catalog/catalog.client.module.js';
import { InventoryClientModule } from './inventory/inventory.client.module.js';
import { OrdersClientModule } from './orders/orders.client.module.js';

@Module({
  imports: [AuthModule, UsersModule, InventoryClientModule, CatalogClientModule, OrdersClientModule],
})
export class AppModule {}