import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';
import { ProductoDto } from '../interfaces/producto-dto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private readonly _URL_BASE: string = 'http://localhost:8080/api/productos';

  //EL CONSTRUCTOR
  constructor(private httpClient: HttpClient) {}

  //obtener los productos
  obtenerProductos(): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(`${this._URL_BASE}/listar`);
  }

  //eliminar un producto
  eliminar(id:number):Observable<void>{
    return  this.httpClient.delete<void>(`${this._URL_BASE}/eliminar/${id}`)
  }

  //guardar un producto
  guardarProducto(productoDto: ProductoDto): Observable<Producto> {
    return this.httpClient.post<Producto>(`${this._URL_BASE}/guardar`, productoDto);
  }

}
