import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';
import { VentaService } from '../../../services/venta.service';
import { ClienteService } from '../../../services/cliente.service';
import { Producto } from '../../../models/producto.model';

@Component({
    selector: 'app-nueva-venta',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, InputTextModule, FormsModule],
    template: `
        <div class="card">
            <h2>Nueva Venta</h2>
            <div class="grid">
                <div class="col-12 md:col-4">
                    <label>Cliente</label>
                    <select [(ngModel)]="clienteId" class="w-full p-2 border-round">
                        <option [value]="0">Seleccionar Cliente</option>
                        <option *ngFor="let c of clientes" [value]="c.id">{{c.nombre}}</option>
                    </select>
                </div>
                <div class="col-12 md:col-8">
                    <label>Buscar Producto</label>
                    <div class="flex gap-2">
                        <input pInputText [(ngModel)]="busqueda" (keyup.enter)="buscarProducto()" placeholder="Código o nombre" class="flex-1" />
                        <button pButton icon="pi pi-search" (click)="buscarProducto()"></button>
                    </div>
                    <div *ngIf="productoEncontrado" class="mt-2 p-3 border-round surface-ground">
                        <div><strong>{{productoEncontrado.nombre}}</strong> - {{productoEncontrado.precioVenta | currency}} - Stock: {{productoEncontrado.stockActual}}</div>
                        <div class="flex gap-2 mt-2">
                            <input pInputText type="number" [(ngModel)]="cantidad" placeholder="Cantidad" class="w-6rem" />
                            <button pButton label="Agregar" icon="pi pi-plus" (click)="agregarAlCarrito()"></button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-4">
                <h3>Carrito</h3>
                <p-table [value]="carrito">
                    <ng-template pTemplate="header"><tr><th>Producto</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th><th></th></tr></ng-template>
                    <ng-template pTemplate="body" let-item let-i="rowIndex">
                        <tr>
                            <td>{{item.nombre}}</td>
                            <td>{{item.cantidad}}</td>
                            <td>{{item.precioVenta | currency}}</td>
                            <td>{{item.cantidad * item.precioVenta | currency}}</td>
                            <td><button pButton icon="pi pi-trash" class="p-button-text p-button-danger" (click)="carrito.splice(i,1); calcularTotal()"></button></td>
                        </tr>
                    </ng-template>
                    <ng-template pTemplate="footer">
                        <tr><td colspan="3" class="text-right font-bold">Total:</td><td class="font-bold">{{total | currency}}</td><td></td></tr>
                    </ng-template>
                </p-table>
                <button pButton label="Procesar Venta" icon="pi pi-check" class="mt-3" (click)="procesarVenta()" [disabled]="carrito.length===0 || clienteId===0"></button>
            </div>
        </div>
    `
})
export class NuevaVentaComponent implements OnInit {
    clientes: any[] = [];
    clienteId: number = 0;
    busqueda = '';
    productoEncontrado: Producto | null = null;
    cantidad = 1;
    carrito: any[] = [];
    total = 0;

    constructor(
        private productoService: ProductoService,
        private ventaService: VentaService,
        private clienteService: ClienteService
    ) {}

    ngOnInit() {
        this.clienteService.getClientes().subscribe({
            next: (data) => { this.clientes = data; }
        });
    }

    buscarProducto() {
        this.productoService.getProductos().subscribe({
            next: (productos) => {
                this.productoEncontrado = productos.find(p => 
                    p.codigo === this.busqueda || 
                    p.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
                ) || null;
            }
        });
    }

    agregarAlCarrito() {
        if (this.productoEncontrado && this.cantidad > 0 && this.cantidad <= this.productoEncontrado.stockActual) {
            const existente = this.carrito.find(i => i.id === this.productoEncontrado?.id);
            if (existente) {
                existente.cantidad += this.cantidad;
            } else {
                this.carrito.push({ ...this.productoEncontrado, cantidad: this.cantidad });
            }
            this.calcularTotal();
            this.productoEncontrado = null;
            this.busqueda = '';
            this.cantidad = 1;
        } else {
            alert('Cantidad no válida o stock insuficiente');
        }
    }

    calcularTotal() {
        this.total = this.carrito.reduce((sum, item) => sum + (item.cantidad * item.precioVenta), 0);
    }

    procesarVenta() {
        const data = {
            id_cliente: this.clienteId,
            detalleVentas: this.carrito.map(item => ({ id_producto: item.id, cantidad: item.cantidad }))
        };
        this.ventaService.createVenta(data).subscribe({
            next: () => {
                alert('Venta procesada exitosamente');
                this.carrito = [];
                this.total = 0;
                this.clienteId = 0;
            },
            error: (err) => {
                console.error(err);
                alert('Error: ' + (err.error?.message || 'Error al procesar venta'));
            }
        });
    }
}