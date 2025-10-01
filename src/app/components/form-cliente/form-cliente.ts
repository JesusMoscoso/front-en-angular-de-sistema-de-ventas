import { Component } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';
import { ClienteDto } from '../../interfaces/cliente-dto';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-cliente',
  imports: [FormsModule],
  templateUrl: './form-cliente.html',
  styleUrl: './form-cliente.css',
})
export class FormCliente {
  constructor(private service: ClienteService, private router: Router) {}

  cliente: ClienteDto = {
    nombre: '',
    apellido: '',
    telefono: '',
  };

  onSubmit() {
    this.guardarCliente();
  }

  guardarCliente() {
    const clienteAGuardar: ClienteDto = {
      nombre: this.cliente.nombre,
      apellido: this.cliente.apellido,
      telefono: this.cliente.telefono,
    };

    this.service.guardarCliente(clienteAGuardar).subscribe({
      next: () => {
        alert('Cliente guardado correctamente');
        this.router.navigate(['/clientes']);
        this.cliente = { nombre: '', apellido: '', telefono: '' };
      },
      error: (err) => console.error('Error al guardar cliente', err),
    });
  }
}
