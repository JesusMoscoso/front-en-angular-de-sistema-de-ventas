import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria';
import { CategoriaDto } from '../interfaces/categoria-dto';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private readonly _URL_BASE: string = 'http://localhost:8080/api/categorias';

  //EL CONSTRUCTOR
  constructor(private httpClient: HttpClient) {}

  obtenerCategorias():Observable<Categoria[]>{
    return this.httpClient.get<Categoria[]>(`${this._URL_BASE}/listar`);
  }

  //eliminar una categoria
  eliminarCategoria(id:number):Observable<void>{
    return this.httpClient.delete<void>(`${this._URL_BASE}/eliminar/${id}`)
  }

  //guardar una categoria
  guardarCategoria(categoriaDto: CategoriaDto): Observable<Categoria> {
      return this.httpClient.post<Categoria>(`${this._URL_BASE}/guardar`, categoriaDto);
    }

}
