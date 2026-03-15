import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { IngredientsController } from "./ingredients/ingredients.controller.js";
import { InventoryController } from "./inventory.controller.js";
import { RecipesController } from "./recipes/recipes.controller.js";

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'INVENTORY_CLIENT',
                transport: Transport.TCP,
                options: { host: '0.0.0.0', port: 3002 },
            },
        ]),
    ],
    controllers: [IngredientsController, InventoryController, RecipesController]
})
export class InventoryClientModule {}