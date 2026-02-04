import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Edit,
  TrendingUp,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ProductTable = ({
  products,
  loading,
  pagination,
  onPageChange,
  onEdit,
  onViewForecast,
  showForecast,
}) => {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${star <= rating ? "fill-warning text-warning" : "text-muted"}`}
          />
        ))}
        <span className="ml-1 text-sm text-muted-foreground">({rating})</span>
      </div>
    );
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  if (loading) {
    return (
      <div className="bg-card rounded-lg border overflow-hidden">
        <div className="p-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-4 py-4 border-b last:border-0">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 flex-1" />
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-24" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-card rounded-lg border p-12 text-center">
        <p className="text-muted-foreground text-lg">No products found</p>
        <p className="text-sm text-muted-foreground mt-2">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-table-header hover:bg-table-header">
              <TableHead className="text-table-header-foreground font-semibold">
                Product Name
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Category
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Cost Price
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Selling Price
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Description
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Stock
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Sold
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold">
                Rating
              </TableHead>
              <TableHead className="text-table-header-foreground font-semibold text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.product_id} className="hover:bg-muted/50">
                <TableCell className="font-medium max-w-[200px] truncate">
                  {product.name}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{product.category}</Badge>
                </TableCell>
                <TableCell>{formatCurrency(product.cost_price)}</TableCell>
                <TableCell className="font-semibold text-primary">
                  {formatCurrency(product.selling_price)}
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-muted-foreground">
                  {product.description || "-"}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      product.available_stock > 50
                        ? "default"
                        : product.available_stock > 10
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {product.available_stock}
                  </Badge>
                </TableCell>
                <TableCell>{product.units_sold}</TableCell>
                <TableCell>{renderStars(product.customer_rating)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(product)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    {showForecast && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewForecast(product)}
                      >
                        <TrendingUp className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t bg-muted/30">
        <div className="text-sm text-muted-foreground">
          Showing {(pagination.page - 1) * pagination.pageSize + 1} to{" "}
          {Math.min(pagination.page * pagination.pageSize, pagination.total)} of{" "}
          {pagination.total} products
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(pagination.page - 1)}
            disabled={pagination.page <= 1}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </Button>
          <div className="flex items-center gap-1">
            {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={pagination.page === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => onPageChange(pageNum)}
                  className="w-8 h-8 p-0"
                >
                  {pageNum}
                </Button>
              );
            })}
            {pagination.totalPages > 5 && (
              <>
                <span className="px-2">...</span>
                <Button
                  variant={
                    pagination.page === pagination.totalPages
                      ? "default"
                      : "outline"
                  }
                  size="sm"
                  onClick={() => onPageChange(pagination.totalPages)}
                  className="w-8 h-8 p-0"
                >
                  {pagination.totalPages}
                </Button>
              </>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(pagination.page + 1)}
            disabled={pagination.page >= pagination.totalPages}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
