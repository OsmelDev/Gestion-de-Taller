import { FC, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Product } from "@/types/products-response-types";
import { useHelper } from "@/hooks/useHelper";
import { ProductDetailsDialog } from "./product-details-dialog";

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const { getStockBadge } = useHelper();
  const [openDialog, setOpenDialog] = useState(false);
  return (
    <>
      <Card
        className="justify-between p-4 min-h-56"
        onClick={() => setOpenDialog(true)}
      >
        <CardHeader className="p-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-md">{product.name}</CardTitle>
              <CardDescription className="mt-1 text-xs font-bold">
                Brand: {product.brand}
              </CardDescription>
            </div>
            {getStockBadge(product.stock)}
          </div>
        </CardHeader>
        <CardContent className="space-y-3  p-0">
          {product.description && (
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Descripción
              </p>
              <p className="text-sm text-foreground">{product.description}</p>
            </div>
          )}
          <div className="flex items-center justify-between border-t border-border pt-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Precio
              </p>
              <p className="text-lg font-bold text-foreground">
                ${product.price.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Categoría
              </p>
              <p className="text-sm text-foreground">{product.category}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <ProductDetailsDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        product={product}
      />
    </>
  );
};

export default ProductCard;
