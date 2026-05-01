import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ProveedorService } from '../../services/proveedor.service';
import { Proveedor } from '../../models/proveedor.model';

@Component({
    selector: 'app-proveedores-list',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, DialogModule, InputTextModule, FormsModule],
    template: `
        <div class="card">
            <div class="flex justify-content-between mb-4">
                <h2>Proveedores</h2>
                <button pButton label="Nuevo Proveedor" icon="pi pi-plus" (click)="abrirModal()"></button>
            </div>
            <p-table [value]="proveedores" [paginator]="true" [rows]="10" [loading]="loading">
                <ng-template pTemplate="header">
                    <tr><th>ID</th><th>Nombre</th><th>Contacto</th><th>Teléfono</th><th>Dirección</th><th>Acciones</th></tr>
                </ng-template>
                <ng-template pTemplate="body" let-p>
                    <tr>
                        <td>{{p.id}}</td>
                        <td>{{p.nombre}}</td>
                        <td>{{p.contacto || '-'}}</td>
                        <td>{{p.telefono || '-'}}</td>
                        <td>{{p.direccion || '-'}}</td>
                        <td>
                            <button pButton icon="pi pi-pencil" class="p-button-rounded p-button-text" (click)="editar(p)"></button>
                            <button pButton icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" (click)="eliminar(p)"></button>
                        </td>
                    </tr>
                </ng-template>
            </p-table>
        </div>

        <p-dialog header="Proveedor" [(visible)]="modalVisible" [modal]="true" [style]="{ width: '450px' }">
            <div class="flex flex-column gap-3">
                <div><label>Nombre *</label><input pInputText [(ngModel)]="edit.nombre" class="w-full" /></div>
                <div><label>Contacto</label><input pInputText [(ngModel)]="edit.contacto" class="w-full" /></div>
                <div><label>Teléfono</label><input pInputText [(ngModel)]="edit.telefono" class="w-full" /></div>
                <div><label>Dirección</label><input pInputText [(ngModel)]="edit.direccion" class="w-full" /></div>
            </div>
            <ng-template pTemplate="footer">
                <button pButton label="Cancelar" icon="pi pi-times" class="p-button-text" (click)="modalVisible=false"></button>
                <button pButton label="Guardar" icon="pi pi-check" (click)="guardar()"></button>
            </ng-template>
        </p-dialog>
    `
})
export class ProveedoresListComponent implements OnInit {
    proveedores: Proveedor[] = [];
    loading = true;
    modalVisible = false;
    edit: Partial<Proveedor> = {};
    editando = false;

    constructor(private service: ProveedorService) {}

    ngOnInit() { this.cargar(); }

    cargar() {
        this.service.getProveedores().subscribe({
            next: (data) => { this.proveedores = data; this.loading = false; },
            error: (err) => { console.error(err); this.loading = false; }
        });
    }

    abrirModal() { this.edit = {}; this.editando = false; this.modalVisible = true; }

    editar(p: Proveedor) { this.edit = { ...p }; this.editando = true; this.modalVisible = true; }

    guardar() {
        if (this.editando && this.edit.id) {
            this.service.updateProveedor(this.edit.id, this.edit).subscribe({
                next: () => { this.modalVisible = false; this.cargar(); }
            });
        } else {
            this.service.createProveedor(this.edit).subscribe({
                next: () => { this.modalVisible = false; this.cargar(); }
            });
        }
    }

    eliminar(p: Proveedor) {
        if (confirm(`¿Eliminar ${p.nombre}?`)) {
            this.service.deleteProveedor(p.id).subscribe({
                next: () => this.cargar()
            });
        }
    }
}