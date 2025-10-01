import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-clientes',
  imports: [CommonModule, RouterLink],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class Clientes implements OnInit {
  clientes: Cliente[] = [];

  constructor(private service: ClienteService) {}

  ngOnInit(): void {
    this.service.obtenerClientes().subscribe({
      next: (data: Cliente[]) => {
        this.clientes = data;
        console.log(this.clientes);
      },
      error: (err) => {
        console.error('Error al obtener productos', err);
      },
    });
  }
}
