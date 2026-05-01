import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../../services/categoria.service';
import { Categoria } from '../../../models/categoria.model';

@Component({
    selector: 'app-categorias-list',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, DialogModule, InputTextModule, FormsModule],
    template: `
        <div class="card">
            <div class="flex justify-content-between align-items-center mb-4">
                <h2 class="m-0">Categorías</h2>
                <button pButton label="Nueva Categoría" icon="pi pi-plus" (click)="abrirModal()"></button>
            </div>

            <p-table [value]="categorias" [paginator]="true" [rows]="10" [loading]="loading">
                <ng-template pTemplate="header">
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Acciones</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-categoria>
                    <tr>
                        <td>{{categoria.id}}</td>
                        <td>{{categoria.nombre}}</td>
                        <td>{{categoria.descripcion || '-'}}</td>
                        <td>
                            <button pButton icon="pi pi-pencil" class="p-button-rounded p-button-text" (click)="editar(categoria)"></button>
                            <button pButton icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" (click)="eliminar(categoria)"></button>
                        </td>
                    </tr>
                </ng-template>
            </p-table>
        </div>

        <!-- Modal de Categoría -->
        <p-dialog header="{{editando ? 'Editar Categoría' : 'Nueva Categoría'}}" 
                  [(visible)]="modalVisible" [modal]="true" [style]="{ width: '450px' }">
            <div class="flex flex-column gap-3">
                <div>
                    <label>Nombre *</label>
                    <input pInputText [(ngModel)]="categoriaEdit.nombre" class="w-full" />
                </div>
                <div>
                    <label>Descripción</label>
                    <textarea rows="3" [(ngModel)]="categoriaEdit.descripcion" class="w-full border-round p-2"></textarea>
                </div>
            </div>
            <ng-template pTemplate="footer">
                <button pButton label="Cancelar" icon="pi pi-times" class="p-button-text" (click)="modalVisible=false"></button>
                <button pButton label="Guardar" icon="pi pi-check" (click)="guardar()"></button>
            </ng-template>
        </p-dialog>
    `
})
export class CategoriasListComponent implements OnInit {
    categorias: Categoria[] = [];
    loading = true;
    modalVisible = false;
    categoriaEdit: any = {};
    editando = false;

    constructor(private categoriaService: CategoriaService) {}

    ngOnInit() {
        this.cargarCategorias();
    }

    cargarCategorias() {
    console.log('Cargando categorías...'); // Para depurar
    this.categoriaService.getCategorias().subscribe({
        next: (data) => {
            console.log('Categorías recibidas:', data); // Para depurar
            this.categorias = data;
            this.loading = false;
        },
        error: (err) => {
            console.error('Error cargando categorías:', err);
            this.loading = false;
        }
    });
}

    abrirModal() {
        this.categoriaEdit = {};
        this.editando = false;
        this.modalVisible = true;
    }

    editar(categoria: Categoria) {
        this.categoriaEdit = { ...categoria };
        this.editando = true;
        this.modalVisible = true;
    }

    guardar() {
        if (this.editando && this.categoriaEdit.id) {
            this.categoriaService.updateCategoria(this.categoriaEdit.id, this.categoriaEdit).subscribe({
                next: () => {
                    this.modalVisible = false;
                    this.cargarCategorias();
                },
                error: (err) => console.error('Error actualizando:', err)
            });
        } else {
            this.categoriaService.createCategoria(this.categoriaEdit).subscribe({
                next: () => {
                    this.modalVisible = false;
                    this.cargarCategorias();
                },
                error: (err) => console.error('Error creando:', err)
            });
        }
    }

    eliminar(categoria: Categoria) {
        if (confirm(`¿Eliminar categoría "${categoria.nombre}"?`)) {
            this.categoriaService.deleteCategoria(categoria.id).subscribe({
                next: () => this.cargarCategorias(),
                error: (err) => console.error('Error eliminando:', err)
            });
        }
    }
}