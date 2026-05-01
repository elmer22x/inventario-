import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { VentaService } from '../../../services/venta.service';

@Component({
    selector: 'app-historial-ventas',
    standalone: true,
    imports: [CommonModule, TableModule],
    template: `
        <div class="card">
            <h2>Historial de Ventas</h2>
            <p-table [value]="ventas" [paginator]="true" [rows]="10">
                <ng-template pTemplate="header">
                    <tr><th>ID</th><th>Fecha</th><th>Cliente</th><th>Total</th></tr>
                </ng-template>
                <ng-template pTemplate="body" let-v>
                    <tr><td>{{v.id}}</td><td>{{v.fecha | date:'dd/MM/yyyy HH:mm'}}</td><td>{{v.cliente?.nombre || 'N/A'}}</td><td>{{v.total | currency}}</td></tr>
                </ng-template>
            </p-table>
        </div>
    `
})
export class HistorialVentasComponent implements OnInit {
    ventas: any[] = [];
    constructor(private ventaService: VentaService) {}
    ngOnInit() { this.ventaService.getVentas().subscribe({ next: (d) => this.ventas = d }); }
}