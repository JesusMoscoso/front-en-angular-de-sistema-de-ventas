import { Routes } from '@angular/router';
import { FormCategorias } from './components/form-categorias/form-categorias';
import { ListaProductos } from './components/lista-productos/lista-productos';
import { Categorias } from './components/categorias/categorias';
import { FormProducto } from './components/form-producto/form-producto';
import { Clientes } from './components/clientes/clientes';
import { FormCliente } from './components/form-cliente/form-cliente';
import { Facturar } from './components/facturar/facturar';

export const routes: Routes = [
  //listaProductos
  { path: '', component: ListaProductos },
  { path: 'categorias', component: Categorias },
  { path: 'newProducto', component: FormProducto },
  { path: 'newCategoria', component: FormCategorias },
  { path: 'newCliente', component: FormCliente },
  { path: 'clientes', component: Clientes },
  { path: 'facturar', component: Facturar },
];
