import { DetallesDto } from "./detalles-dto";

export interface FacturaDto {
    fecha:Date;
    tipoPago:string;
    clienteId:number;
    detalles: DetallesDto[];

}
