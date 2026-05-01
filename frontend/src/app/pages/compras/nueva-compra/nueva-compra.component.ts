import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';
import { ProveedorService } from '../../../services/proveedor.service';

@Component({
    selector: 'app-nueva-compra',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, InputTextModule, FormsModule],
    template: `<div class="card"><h2>Nueva Compra</h2><p>Componente en construcción</p></div>`
})
export class NuevaCompraComponent implements OnInit {
    constructor() {}
    ngOnInit() {}
}