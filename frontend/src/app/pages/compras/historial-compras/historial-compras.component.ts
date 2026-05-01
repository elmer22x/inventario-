import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CompraService } from '../../../services/compra.service';

@Component({
    selector: 'app-historial-compras',
    standalone: true,
    imports: [CommonModule, TableModule],
    template: `
        <div class="card">
            <h2>Historial de Compras</h2>
            <p-table [value]="compras" [paginator]="true" [rows]="10">
                <ng-template pTemplate="header"><tr><th>ID</th><th>Fecha</th><th>Proveedor</th><th>Total</th></tr></ng-template>
                <ng-template pTemplate="body" let-c><tr><td>{{c.id}}</td><td>{{c.fecha | date}}</td><td>{{c.proveedor?.nombre}}</td><td>{{c.total | currency}}</td></tr></ng-template>
            </p-table>
        </div>
    `
})
export class HistorialComprasComponent implements OnInit {
    compras: any[] = [];
    constructor(private compraService: CompraService) {}
    ngOnInit() { this.compraService.getCompras().subscribe({ next: (d) => this.compras = d }); }
}