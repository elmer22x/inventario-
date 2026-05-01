import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';
import { CategoriaService } from '../../../services/categoria.service';
import { ProveedorService } from '../../../services/proveedor.service';

@Component({
    selector: 'app-productos-list',
    standalone: true,
    imports: [
        CommonModule, TableModule, ButtonModule, DialogModule, 
        InputTextModule, InputNumberModule, FormsModule
    ],
    template: `
        <div class="card">
            <div class="flex justify-content-between align-items-center mb-4">
                <h2 class="m-0">Productos</h2>
                <button pButton label="Nuevo Producto" icon="pi pi-plus" (click)="abrirModal()"></button>
            </div>

            <p-table [value]="productos" [paginator]="true" [rows]="10" [loading]="loading">
                <ng-template pTemplate="header">
                    <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Precio Venta</th>
                        <th>Stock</th>
                        <th>Stock Mínimo</th>
                        <th>Categoría</th>
                        <th>Proveedor</th>
                        <th>Acciones</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-producto>
                    <tr>
                        <td>{{producto.codigo}}</td>
                        <td>{{producto.nombre}}</td>
                        <td>{{producto.precioVenta | currency}}</td>
                        <td>{{producto.stockActual}}</td>
                        <td>{{producto.stockMinimo}}</td>
                        <td>{{producto.categoria?.nombre || '-'}}</td>
                        <td>{{producto.proveedor?.nombre || '-'}}</td>
                        <td>
                            <button pButton icon="pi pi-pencil" class="p-button-rounded p-button-text" (click)="editar(producto)"></button>
                            <button pButton icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" (click)="eliminar(producto)"></button>
                        </td>
                    </tr>
                </ng-template>
            </p-table>
        </div>

        <p-dialog header="{{editando ? 'Editar Producto' : 'Nuevo Producto'}}" 
                  [(visible)]="modalVisible" [modal]="true" [style]="{ width: '550px' }">
            <div class="flex flex-column gap-3">
                <div><label>Código *</label><input pInputText [(ngModel)]="productoEdit.codigo" class="w-full" /></div>
                <div><label>Nombre *</label><input pInputText [(ngModel)]="productoEdit.nombre" class="w-full" /></div>
                <div><label>Descripción</label><textarea rows="2" [(ngModel)]="productoEdit.descripcion" class="w-full border-round p-2"></textarea></div>
                <div class="grid">
                    <div class="col-6"><label>Precio Compra</label><p-inputNumber [(ngModel)]="productoEdit.precioCompra" mode="currency" currency="USD"></p-inputNumber></div>
                    <div class="col-6"><label>Precio Venta</label><p-inputNumber [(ngModel)]="productoEdit.precioVenta" mode="currency" currency="USD"></p-inputNumber></div>
                </div>
                <div class="grid">
                    <div class="col-6"><label>Stock Actual</label><p-inputNumber [(ngModel)]="productoEdit.stockActual" mode="decimal"></p-inputNumber></div>
                    <div class="col-6"><label>Stock Mínimo</label><p-inputNumber [(ngModel)]="productoEdit.stockMinimo" mode="decimal"></p-inputNumber></div>
                </div>
                <div>
                    <label>Categoría</label>
                    <select [(ngModel)]="productoEdit.categoria" class="w-full p-2 border-round">
                        <option [value]="0">Seleccionar</option>
                        <option *ngFor="let c of categorias" [value]="c.id">{{c.nombre}}</option>
                    </select>
                </div>
                <div>
                    <label>Proveedor</label>
                    <select [(ngModel)]="productoEdit.proveedor" class="w-full p-2 border-round">
                        <option [value]="0">Seleccionar</option>
                        <option *ngFor="let p of proveedores" [value]="p.id">{{p.nombre}}</option>
                    </select>
                </div>
            </div>
            <ng-template pTemplate="footer">
                <button pButton label="Cancelar" icon="pi pi-times" class="p-button-text" (click)="modalVisible=false"></button>
                <button pButton label="Guardar" icon="pi pi-check" (click)="guardar()"></button>
            </ng-template>
        </p-dialog>
    `
})
export class ProductosListComponent implements OnInit {
    productos: any[] = [];
    categorias: any[] = [];
    proveedores: any[] = [];
    loading = true;
    modalVisible = false;
    productoEdit: any = {};
    editando = false;

    constructor(
        private productoService: ProductoService,
        private categoriaService: CategoriaService,
        private proveedorService: ProveedorService
    ) {}

    ngOnInit() {
        this.cargarProductos();
        this.cargarCategorias();
        this.cargarProveedores();
    }

    cargarProductos() {
        this.productoService.getProductos().subscribe({
            next: (data) => { this.productos = data; this.loading = false; },
            error: (err) => { console.error(err); this.loading = false; }
        });
    }

    cargarCategorias() {
        this.categoriaService.getCategorias().subscribe({
            next: (data) => { this.categorias = data; }
        });
    }

    cargarProveedores() {
        this.proveedorService.getProveedores().subscribe({
            next: (data) => { this.proveedores = data; }
        });
    }

    abrirModal() {
        this.productoEdit = { stockActual: 0, stockMinimo: 0, precioCompra: 0, precioVenta: 0, categoria: 0, proveedor: 0 };
        this.editando = false;
        this.modalVisible = true;
    }

    editar(producto: any) {
        this.productoEdit = { 
            ...producto,
            categoria: producto.categoria?.id || 0,
            proveedor: producto.proveedor?.id || 0
        };
        this.editando = true;
        this.modalVisible = true;
    }

    guardar() {
        const data = {
            codigo: this.productoEdit.codigo,
            nombre: this.productoEdit.nombre,
            descripcion: this.productoEdit.descripcion,
            precioCompra: this.productoEdit.precioCompra,
            precioVenta: this.productoEdit.precioVenta,
            stockActual: this.productoEdit.stockActual,
            stockMinimo: this.productoEdit.stockMinimo,
            id_categoria: this.productoEdit.categoria === 0 ? null : this.productoEdit.categoria,
            id_proveedor: this.productoEdit.proveedor === 0 ? null : this.productoEdit.proveedor
        };

        if (this.editando && this.productoEdit.id) {
            this.productoService.updateProducto(this.productoEdit.id, data).subscribe({
                next: () => { this.modalVisible = false; this.cargarProductos(); }
            });
        } else {
            this.productoService.createProducto(data).subscribe({
                next: () => { this.modalVisible = false; this.cargarProductos(); }
            });
        }
    }

    eliminar(producto: any) {
        if (confirm(`¿Eliminar producto ${producto.nombre}?`)) {
            this.productoService.deleteProducto(producto.id).subscribe({
                next: () => this.cargarProductos()
            });
        }
    }
}