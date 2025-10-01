import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClienteDto } from '../interfaces/cliente-dto';
import { Cliente } from '../models/cliente';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private readonly _URL_BASE: string = 'http://localhost:8080/api/clientes';

    //EL CONSTRUCTOR
  constructor(private httpClient: HttpClient) {}

  
    obtenerClientes():Observable<Cliente[]>{
      return this.httpClient.get<Cliente[]>(`${this._URL_BASE}/listar`);
    }

  guardarCliente(clienteDto: ClienteDto): Observable<Cliente> {
        return this.httpClient.post<Cliente>(`${this._URL_BASE}/guardar`, clienteDto);
  }

}
