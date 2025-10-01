import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente';
import { FacturaDto } from '../../interfaces/factura-dto';
import { DetallesDto } from '../../interfaces/detalles-dto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-facturar',
  imports: [CommonModule, FormsModule],
  templateUrl: './facturar.html',
  styleUrl: './facturar.css',
})
export class Facturar implements OnInit {
  constructor(
    private clienteService: ClienteService,
    private productoService: ProductoService
  ) {}

  clientes: Cliente[] = [];
  productos: Producto[] = [];

  //hacer una factura
  factura: FacturaDto = {
    fecha: new Date(),
    tipoPago: '',
    clienteId: 0,
    detalles: [],
  };

  //hacer un detalle
  detalle: DetallesDto = {
    facturaId: 0,
    productoId: 0,
    precio: 0,
    cantidad: 0,
  };

  ngOnInit(): void {
    this.clienteService.obtenerClientes().subscribe({
      next: (clientes) => (this.clientes = clientes),
      error: (err) => console.error('Error al obtener clientes', err),
    });

    this.productoService.obtenerProductos().subscribe({
      next: (productos) => (this.productos = productos),
      error: (err) => console.error('Error al obtener los prosuctos', err),
    });
  }

  //modal de cliente
  seleccionarCliente(cliente: Cliente) {
    this.factura.clienteId = cliente.id;
  }

  getClienteSeleccionado(): string {
    const cliente = this.clientes.find((c) => c.id === this.factura.clienteId);
    return cliente ? `${cliente.nombre} ${cliente.apellido}` : '';
  }

  //modal de productos
  //modal de cliente
  seleccionarProducto(producto: Producto) {
    this.detalle.productoId = producto.id;
  }

  getProductoSeleccionado(): string {
    const producto = this.productos.find(
      (p) => p.id === this.detalle.productoId
    );
    return producto ? producto.nombre : '';
  }
}
