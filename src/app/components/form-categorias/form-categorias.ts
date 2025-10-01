import { Component, OnInit } from '@angular/core';
import { CategoriaDto } from '../../interfaces/categoria-dto';
import { CategoriaService } from '../../services/categoria.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form-categorias',
  templateUrl: './form-categorias.html',
  styleUrls: ['./form-categorias.css'],
  imports: [CommonModule, FormsModule]
})
export class FormCategorias implements OnInit {

  categoria: CategoriaDto = { nombre: '' };

  constructor(
    private categoriaService: CategoriaService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  guardarCategoria() {
    this.categoriaService.guardarCategoria(this.categoria).subscribe({
      next: () => {
        alert('Categoría guardada correctamente');
        this.router.navigate(['/categorias']);
      },
      error: (err) => console.error('Error al guardar categoría', err),
    });
  }

  onSubmit() {
    this.guardarCategoria(); 
  }
}
