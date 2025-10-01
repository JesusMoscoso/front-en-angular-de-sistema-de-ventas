import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto.service';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './lista-productos.html',
  styleUrls: ['./lista-productos.css'],
})
export class ListaProductos implements OnInit {
  //variable de lista de productos
  productos: Producto[] = [];

  constructor(private service: ProductoService) {}

  ngOnInit(): void {
    this.service.obtenerProductos().subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
        console.log(this.productos);
      },
      error: (err) => {
        console.error('Error al obtener productos', err);
      },
    });
  }

  eliminarProducto(id: number) {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      this.service.eliminar(id).subscribe({
        next: () => {
          this.productos = this.productos.filter((p) => p.id !== id);
        },
        error: (err) => console.error(err),
      });
    }
  }
}
