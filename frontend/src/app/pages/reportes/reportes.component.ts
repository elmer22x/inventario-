import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { VentaService } from '../../services/venta.service';
import { ProductoService } from '../../services/producto.service';

@Component({
    selector: 'app-reportes',
    standalone: true,
    imports: [CommonModule, CardModule, TableModule, ButtonModule],
    template: `
        <div class="grid">
            <div class="col-12">
                <div class="card">
                    <h2>Reportes</h2>
                    <div class="grid">
                        <div class="col-6">
                            <p-card header="Ventas Totales">
                                <h1>{{totalVentas | currency}}</h1>
                            </p-card>
                        </div>
                        <div class="col-6">
                            <p-card header="Productos con Bajo Stock">
                                <p-table [value]="productosBajoStock">
                                    <ng-template pTemplate="header"><tr><th>Producto</th><th>Stock</th><th>Mínimo</th></tr></ng-template>
                                    <ng-template pTemplate="body" let-p>
                                        <tr><td>{{p.nombre}}</td><td class="text-red-500">{{p.stockActual}}</td><td>{{p.stockMinimo}}</td></tr>
                                    </ng-template>
                                </p-table>
                            </p-card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class ReportesComponent {
    totalVentas = 0;
    productosBajoStock: any[] = [];

    constructor(private ventaService: VentaService, private productoService: ProductoService) {
        this.ventaService.getVentas().subscribe({ next: (v) => { this.totalVentas = v.reduce((s, v) => s + v.total, 0); } });
        this.productoService.getProductos().subscribe({ next: (p) => { this.productosBajoStock = p.filter(p => p.stockActual <= p.stockMinimo); } });
    }
}