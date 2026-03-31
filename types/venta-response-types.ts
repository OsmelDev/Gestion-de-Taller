export interface Venta {
  _id: string;
  comprobante: string;
  product: {
    _id: string;
    name: string;
    price:number
    brand:string
  };
  vendidoPor: {
    _id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}
