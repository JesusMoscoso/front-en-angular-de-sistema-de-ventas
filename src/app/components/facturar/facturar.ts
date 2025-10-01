import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';
import { ProductoService } from '../../services/producto.service';
import { Cliente } from '../../models/cliente';
import { Producto } from '../../models/producto';
import { FacturaDto } from '../../interfaces/factura-dto';
import { DetallesDto } from '../../interfaces/detalles-dto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-facturar',
  imports: [CommonModule, FormsModule],
  templateUrl: './facturar.html',
  styleUrls: ['./facturar.css'],
})
export class Facturar implements OnInit {
  clientes: Cliente[] = [];
  productos: Producto[] = [];

  factura: FacturaDto = {
    fecha: new Date(),
    tipoPago: '',
    clienteId: 0,
    detalles: [],
  };

  // detalle temporal para selección
  detalle: DetallesDto = {
    facturaId: 0,
    productoId: 0,
    precio: 0,
    cantidad: 0,
  };

  constructor(
    private clienteService: ClienteService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.clienteService.obtenerClientes().subscribe({
      next: (clientes) => (this.clientes = clientes),
      error: (err) => console.error('Error al obtener clientes', err),
    });

    this.productoService.obtenerProductos().subscribe({
      next: (productos) => (this.productos = productos),
      error: (err) => console.error('Error al obtener productos', err),
    });
  }

  // Selección de cliente
  seleccionarCliente(cliente: Cliente) {
    this.factura.clienteId = cliente.id;
  }

  getClienteSeleccionado(): string {
    const cliente = this.clientes.find((c) => c.id === this.factura.clienteId);
    return cliente ? `${cliente.nombre} ${cliente.apellido}` : '';
  }

  // Selección de producto
  seleccionarProducto(producto: Producto) {
    this.detalle.productoId = producto.id;
  }

  getProductoSeleccionado(): string {
    const producto = this.productos.find(
      (p) => p.id === this.detalle.productoId
    );
    return producto ? producto.nombre : '';
  }

  getNombreProducto(id: number): string {
    const producto = this.productos.find((p) => p.id === id);
    return producto ? producto.nombre : '';
  }

  // Agregar producto a la lista de detalles
  agregarProducto(cantidadInput: HTMLInputElement) {
    if (!this.detalle.productoId) return;

    const cantidad = parseInt(cantidadInput.value, 10);
    if (cantidad <= 0) return;

    const producto = this.productos.find(
      (p) => p.id === this.detalle.productoId
    );
    if (!producto) return;

    this.factura.detalles.push({
      facturaId: 0,
      productoId: producto.id,
      precio: producto.precio,
      cantidad,
    });

    // limpiar selección
    this.detalle.productoId = 0;
    cantidadInput.value = '1';
  }
}
