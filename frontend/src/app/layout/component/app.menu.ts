import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul> `,
})
export class AppMenu {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Dashboard',
                icon: 'pi pi-fw pi-home',
                routerLink: ['/dashboard']
            },
            {
                label: 'Inventario',
                icon: 'pi pi-fw pi-box',
                items: [
                    {
                        label: 'Productos',
                        icon: 'pi pi-fw pi-tag',
                        routerLink: ['/pages/inventario/productos']
                    },
                    {
                        label: 'Categorías',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/pages/inventario/categorias']
                    }
                ]
            },
            {
                label: 'Ventas',
                icon: 'pi pi-fw pi-shopping-cart',
                items: [
                    {
                        label: 'Nueva Venta',
                        icon: 'pi pi-fw pi-plus',
                        routerLink: ['/pages/ventas/nueva']
                    },
                    {
                        label: 'Historial',
                        icon: 'pi pi-fw pi-history',
                        routerLink: ['/pages/ventas/historial']
                    }
                ]
            },
            {
                label: 'Compras',
                icon: 'pi pi-fw pi-truck',
                items: [
                    {
                        label: 'Nueva Compra',
                        icon: 'pi pi-fw pi-plus',
                        routerLink: ['/pages/compras/nueva']
                    },
                    {
                        label: 'Historial',
                        icon: 'pi pi-fw pi-history',
                        routerLink: ['/pages/compras/historial']
                    }
                ]
            },
            {
                label: 'Clientes',
                icon: 'pi pi-fw pi-users',
                routerLink: ['/pages/clientes']
            },
            {
                label: 'Proveedores',
                icon: 'pi pi-fw pi-building',
                routerLink: ['/pages/proveedores']
            },
            {
                label: 'Reportes',
                icon: 'pi pi-fw pi-chart-bar',
                routerLink: ['/pages/reportes']
            },
            {
                label: 'Configuración',
                icon: 'pi pi-fw pi-cog',
                routerLink: ['/pages/configuracion']
            }
        ];
    }
}