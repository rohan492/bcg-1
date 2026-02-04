import { useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

const DemandForecastModal = ({ isOpen, onClose, product }) => {
  // Generate mock forecast data based on product
  const forecastData = useMemo(() => {
    if (!product) return [];

    const basePrice = product.selling_price;
    const baseDemand = product.units_sold || 100;
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    return months.map((month, index) => {
      // Simulate seasonal demand patterns
      const seasonalFactor = 1 + Math.sin((index / 12) * 2 * Math.PI) * 0.3;
      const randomVariation = 0.9 + Math.random() * 0.2;

      const demand = Math.round(baseDemand * seasonalFactor * randomVariation);

      // Price elasticity: higher demand might allow for higher prices
      const priceVariation = basePrice * (0.95 + (demand / baseDemand) * 0.1);

      return {
        month,
        demand,
        sellingPrice: Math.round(priceVariation * 100) / 100,
        optimalPrice: Math.round(priceVariation * 1.05 * 100) / 100,
      };
    });
  }, [product]);

  const stats = useMemo(() => {
    if (!forecastData.length) return null;

    const avgDemand =
      forecastData.reduce((sum, d) => sum + d.demand, 0) / forecastData.length;
    const maxDemand = Math.max(...forecastData.map((d) => d.demand));
    const minDemand = Math.min(...forecastData.map((d) => d.demand));
    const avgOptimalPrice =
      forecastData.reduce((sum, d) => sum + d.optimalPrice, 0) /
      forecastData.length;

    return { avgDemand, maxDemand, minDemand, avgOptimalPrice };
  }, [forecastData]);

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Demand Forecast
          </DialogTitle>
          <DialogDescription>
            Predicted demand and pricing trends for {product.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Product Info */}
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">{product.category}</Badge>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">
                  Current Price: ${product.selling_price}
                </span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Avg. Demand
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.round(stats.avgDemand)}
                  </div>
                  <p className="text-xs text-muted-foreground">units/month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-success" />
                    Peak Demand
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-success">
                    {stats.maxDemand}
                  </div>
                  <p className="text-xs text-muted-foreground">units</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                    <TrendingDown className="w-4 h-4 text-destructive" />
                    Min Demand
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">
                    {stats.minDemand}
                  </div>
                  <p className="text-xs text-muted-foreground">units</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-primary" />
                    Optimal Price
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">
                    ${stats.avgOptimalPrice.toFixed(2)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    avg. suggested
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Demand Forecast vs Selling Price</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={forecastData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-muted"
                    />
                    <XAxis
                      dataKey="month"
                      className="text-muted-foreground"
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                    />
                    <YAxis
                      yAxisId="left"
                      className="text-muted-foreground"
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      label={{
                        value: "Demand",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      className="text-muted-foreground"
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      label={{
                        value: "Price ($)",
                        angle: 90,
                        position: "insideRight",
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="demand"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--primary))" }}
                      name="Demand"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="sellingPrice"
                      stroke="hsl(var(--warning))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--warning))" }}
                      name="Selling Price"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="optimalPrice"
                      stroke="hsl(var(--success))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: "hsl(var(--success))" }}
                      name="Optimal Price"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                  Demand shows seasonal patterns with peaks in summer months
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-success mt-1.5" />
                  Optimal pricing suggests a{" "}
                  {(
                    ((stats?.avgOptimalPrice || 0) / product.selling_price) *
                      100 -
                    100
                  ).toFixed(1)}
                  % increase opportunity
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-warning mt-1.5" />
                  Consider promotional pricing during low-demand periods
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemandForecastModal;
