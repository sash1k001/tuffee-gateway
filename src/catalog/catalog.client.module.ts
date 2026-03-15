import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { CategoriesController } from "./categories/categories.controller.js";
import { ProductsController } from "./products/products.controller.js";

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'CATALOG_CLIENT',
                transport: Transport.TCP,
                options: { host: '0.0.0.0', port: 3001 },
            },
        ]),
    ],
    controllers: [CategoriesController, ProductsController]
})
export class CatalogClientModule {}