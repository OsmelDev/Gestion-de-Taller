// "use client";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Input } from "@/components/ui/input";
// import { Search } from "lucide-react";
// import { formatDistanceToNow } from "date-fns";
// import { es } from "date-fns/locale";
// import { Venta } from "@/types/venta-response-types";
// import { useFilter } from "@/hooks/useFilters";
// import StoreSumaryCard from "./StoreSumaryCard";

// interface ProductsStoreTableProps {
//   venta: Venta[];
// }

// export function ProductsStoreTable({ venta }: ProductsStoreTableProps) {
//   const { setSearchTerm, searchTerm, filteredVentas } = useFilter();

//   return (
//     <div className="space-y-4 min-h-96">
//       <div className="relative ">
//         <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//         <Input
//           placeholder="Buscar trabajos por brand, precio, nombre del producto o el vendedor..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="pl-10"
//         />
//       </div>
//       <div className=" flex flex-col gap-12 justify-between min-h-96">
//         <div className="rounded-lg border border-border max-h-96 overflow-scroll">
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Comprobante</TableHead>
//                 <TableHead>Brand</TableHead>
//                 <TableHead>Producto</TableHead>
//                 <TableHead>Precio</TableHead>
//                 <TableHead>Vendido por</TableHead>
//                 <TableHead>Fecha</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredVentas(venta).length === 0 ? (
//                 <TableRow>
//                   <TableCell
//                     colSpan={6}
//                     className="text-center text-muted-foreground"
//                   >
//                     No se encontraron ventas
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 filteredVentas(venta).map((log) => (
//                   <TableRow key={log._id}>
//                     <TableCell>
//                       <p className="text-sm text-muted-foreground">
//                         {log.comprobante}
//                       </p>
//                     </TableCell>
//                     <TableCell>
//                       <p className="text-sm text-muted-foreground">
//                         {log.product.brand || "N/A"}
//                       </p>
//                     </TableCell>
//                     <TableCell>
//                       <p className="font-medium">{log.product.name || "N/A"}</p>
//                     </TableCell>
//                     <TableCell className="max-w-md">
//                       <p className="line-clamp-2">${log.product.price}</p>
//                     </TableCell>
//                     <TableCell>{log.vendidoPor.name}</TableCell>
//                     <TableCell className="text-sm text-muted-foreground">
//                       {formatDistanceToNow(new Date(log.createdAt), {
//                         addSuffix: true,
//                         locale: es,
//                       })}
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </div>
//         {/* Summary Card */}
//         <StoreSumaryCard data={filteredVentas(venta)} />
//       </div>
//     </div>
//   );
// }

"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {  Search } from "lucide-react";
import { Venta } from "@/types/venta-response-types";
import { useFilter } from "@/hooks/useFilters";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

interface ProductsTableProps {
  ventas: Venta[] | [];
}

export function ProductsStoreTable({ ventas }: ProductsTableProps) {
  const { setSearchTerm, searchTerm, filteredVentas } = useFilter();

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar productos por nombre, categoría o Brand..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="rounded-lg border border-border">
        <Table>
          <TableHeader>
          <TableRow>
                <TableHead >Comprobante</TableHead>
                <TableHead >Brand</TableHead>
                <TableHead >Producto</TableHead>
                <TableHead >Precio</TableHead>
                <TableHead >Vendido por</TableHead>
                <TableHead >Fecha</TableHead>
              </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVentas.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6 }
                  className="text-center text-muted-foreground"
                >
                  No se encontraron productos
                </TableCell>
              </TableRow>
            ) : (
              filteredVentas(ventas).map((venta) => (
                <TableRow key={venta._id}>
                  <TableCell className="text-xs font-bold border ">
                    {venta.comprobante}
                  </TableCell>
                  <TableCell >{venta.product.brand}</TableCell>
                  <TableCell >{venta.product.name}</TableCell>
                  <TableCell >${venta.product.price?.toFixed(2)}</TableCell>
                  <TableCell >{venta.vendidoPor.name}</TableCell>
                  <TableCell className="w-12" >{formatDistanceToNow(new Date(venta.createdAt), {
                        addSuffix: true,
                        locale: es,
                      })}
                      </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
