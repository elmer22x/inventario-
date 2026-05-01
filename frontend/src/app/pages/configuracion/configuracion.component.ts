import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-configuracion',
    standalone: true,
    imports: [CommonModule, CardModule, InputTextModule, ButtonModule, FormsModule],
    template: `
        <div class="card">
            <h2>Configuración de la Empresa</h2>
            <div class="grid">
                <div class="col-12 md:col-6">
                    <div class="flex flex-column gap-3">
                        <div><label>Nombre Empresa</label><input pInputText [(ngModel)]="config.nombreEmpresa" class="w-full" /></div>
                        <div><label>Teléfono</label><input pInputText [(ngModel)]="config.telefono" class="w-full" /></div>
                        <div><label>Dirección</label><textarea rows="3" class="w-full"></textarea></div>
                        <button pButton label="Guardar Configuración" icon="pi pi-save"></button>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class ConfiguracionComponent {
    config = { nombreEmpresa: 'Mi Inventario', telefono: '', direccion: '' };
}