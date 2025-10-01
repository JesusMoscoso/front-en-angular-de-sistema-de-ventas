import { Component, OnInit } from '@angular/core';
import { Categoria } from '../../models/categoria';
import { CategoriaService } from '../../services/categoria.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias implements OnInit {
  categorias: Categoria[] = [];

  constructor(private service: CategoriaService) {}

  ngOnInit(): void {
    this.service.obtenerCategorias().subscribe({
      next: (data: Categoria[]) => {
        this.categorias = data;
        console.log(this.categorias);
      },
      error: (err) => {
        console.error('Error al obtener Categorias', err);
      },
    });
  }

  eliminarCategoria(id: number) {
    if (confirm('¿Seguro que deseas eliminar esta categoria?')) {
      this.service.eliminarCategoria(id).subscribe({
        next: () => {
          this.categorias = this.categorias.filter((c) => c.id !== id);
        },
        error: (err) => console.error(err),
      });
    }
  }
}
