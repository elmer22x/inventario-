import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
    selector: 'app-clientes-list',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, DialogModule, InputTextModule, FormsModule],
    template: `
        <div class="card">
            <div class="flex justify-content-between mb-4">
                <h2>Clientes</h2>
                <button pButton label="Nuevo Cliente" icon="pi pi-plus" (click)="abrirModal()"></button>
            </div>

            <p-table [value]="clientes" [paginator]="true" [rows]="10" [loading]="loading">
                <ng-template pTemplate="header">
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Dirección</th>
                        <th>Acciones</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-cliente>
                    <tr>
                        <td>{{cliente.id}}</td>
                        <td>{{cliente.nombre}}</td>
                        <td>{{cliente.email || '-'}}</td>
                        <td>{{cliente.telefono || '-'}}</td>
                        <td>{{cliente.direccion || '-'}}</td>
                        <td>
                            <button pButton icon="pi pi-pencil" class="p-button-rounded p-button-text" (click)="editar(cliente)"></button>
                            <button pButton icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" (click)="eliminar(cliente)"></button>
                        </td>
                    </tr>
                </ng-template>
            </p-table>
        </div>

        <p-dialog header="Cliente" [(visible)]="modalVisible" [modal]="true" [style]="{ width: '450px' }">
            <div class="flex flex-column gap-3">
                <div><label>Nombre *</label><input pInputText [(ngModel)]="clienteEdit.nombre" class="w-full" /></div>
                <div><label>Email</label><input pInputText [(ngModel)]="clienteEdit.email" class="w-full" /></div>
                <div><label>Teléfono</label><input pInputText [(ngModel)]="clienteEdit.telefono" class="w-full" /></div>
                <div><label>Dirección</label><textarea pInputTextarea [(ngModel)]="clienteEdit.direccion" rows="2" class="w-full"></textarea></div>
            </div>
            <ng-template pTemplate="footer">
                <button pButton label="Cancelar" icon="pi pi-times" class="p-button-text" (click)="modalVisible=false"></button>
                <button pButton label="Guardar" icon="pi pi-check" (click)="guardar()"></button>
            </ng-template>
        </p-dialog>
    `
})
export class ClientesListComponent implements OnInit {
    clientes: Cliente[] = [];
    loading = true;
    modalVisible = false;
    clienteEdit: Partial<Cliente> = {};
    editando = false;

    constructor(private clienteService: ClienteService) {}

    ngOnInit() { this.cargar(); }

    cargar() {
        this.clienteService.getClientes().subscribe({
            next: (data) => { this.clientes = data; this.loading = false; },
            error: (err) => { console.error(err); this.loading = false; }
        });
    }

    abrirModal() { this.clienteEdit = {}; this.editando = false; this.modalVisible = true; }
    editar(c: Cliente) { this.clienteEdit = { ...c }; this.editando = true; this.modalVisible = true; }

    guardar() {
        if (this.editando && this.clienteEdit.id) {
            this.clienteService.updateCliente(this.clienteEdit.id, this.clienteEdit).subscribe({ next: () => { this.modalVisible = false; this.cargar(); } });
        } else {
            this.clienteService.createCliente(this.clienteEdit).subscribe({ next: () => { this.modalVisible = false; this.cargar(); } });
        }
    }

    eliminar(c: Cliente) {
        if (confirm(`¿Eliminar ${c.nombre}?`)) {
            this.clienteService.deleteCliente(c.id).subscribe({ next: () => this.cargar() });
        }
    }
}