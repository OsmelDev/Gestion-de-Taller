import { User } from "./auth-response-types";
import { Product } from "./products-response-types";
import { Client } from "./reception-response-types";
import { Venta } from "./venta-response-types";
import { Worklog, Worklogs } from "./worklogs-response-types";

export interface Analitycs{
    users:User[]
    products:Product[]
    worklogs:Worklogs[]
    ventas:Venta[],
    clients:Client[]
}