import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria';
import { ProductoDto } from '../../interfaces/producto-dto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-form-producto',
  templateUrl: './form-producto.html',
  styleUrls: ['./form-producto.css'],
  imports: [CommonModule, FormsModule],
})
export class FormProducto implements OnInit {
  producto: ProductoDto = {
    nombre: '',
    precio: 0,
    imagen: '',
    categoriaId: 0,
  };

  categorias: Categoria[] = [];

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoriaService.obtenerCategorias().subscribe({
      next: (data) => (this.categorias = data),
      error: (err) => console.error('Error al cargar categorías', err),
    });
  }

  seleccionarCategoria(cat: Categoria) {
    this.producto.categoriaId = cat.id;
  }

  getCategoriaSeleccionada(): string {
    const categoria = this.categorias.find(
      (c) => c.id === this.producto.categoriaId
    );
    return categoria ? categoria.nombre : '';
  }

  onSubmit() {
    this.guardarProducto();
  }

  guardarProducto() {
    const productoParaGuardar: ProductoDto = {
      nombre: this.producto.nombre,
      precio: this.producto.precio,
      imagen: this.producto.imagen,
      categoriaId: Number(this.producto.categoriaId),
    };

    this.productoService.guardarProducto(productoParaGuardar).subscribe({
      next: () => {
        alert('Producto guardado correctamente');
        this.router.navigate(['/']);
        this.producto = { nombre: '', precio: 0, imagen: '', categoriaId: 0 };
      },
      error: (err) => console.error('Error al guardar producto', err),
    });
  }
}
