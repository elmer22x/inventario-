import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Crud } from './crud/crud';
import { Empty } from './empty/empty';

// Importaciones de nuestros componentes (los crearemos después)
import { ProductosListComponent } from './inventario/productos/productos-list.component';
import { CategoriasListComponent } from './inventario/categorias/categorias-list.component';
import { NuevaVentaComponent } from './ventas/nueva-venta/nueva-venta.component';
import { HistorialVentasComponent } from './ventas/historial-ventas/historial-ventas.component';
import { NuevaCompraComponent } from './compras/nueva-compra/nueva-compra.component';
import { HistorialComprasComponent } from './compras/historial-compras/historial-compras.component';
import { ClientesListComponent } from './clientes/clientes-list.component';
import { ProveedoresListComponent } from './proveedores/proveedores-list.component';
import { ReportesComponent } from './reportes/reportes.component';
import { ConfiguracionComponent } from './configuracion/configuracion.component';

export default [
    // Rutas originales del template (se mantienen)
    { path: 'documentation', component: Documentation },
    { path: 'crud', component: Crud },
    { path: 'empty', component: Empty },
    
    // NUEVAS RUTAS PARA INVENTARIO
    { path: 'inventario/productos', component: ProductosListComponent, data: { title: 'Productos' } },
    { path: 'inventario/categorias', component: CategoriasListComponent, data: { title: 'Categorías' } },
    { path: 'ventas/nueva', component: NuevaVentaComponent, data: { title: 'Nueva Venta' } },
    { path: 'ventas/historial', component: HistorialVentasComponent, data: { title: 'Historial de Ventas' } },
    { path: 'compras/nueva', component: NuevaCompraComponent, data: { title: 'Nueva Compra' } },
    { path: 'compras/historial', component: HistorialComprasComponent, data: { title: 'Historial de Compras' } },
    { path: 'clientes', component: ClientesListComponent, data: { title: 'Clientes' } },
    { path: 'proveedores', component: ProveedoresListComponent, data: { title: 'Proveedores' } },
    { path: 'reportes', component: ReportesComponent, data: { title: 'Reportes' } },
    { path: 'configuracion', component: ConfiguracionComponent, data: { title: 'Configuración' } },
    
    // Redirección por defecto
    { path: '**', redirectTo: '/notfound' }
] as Routes;