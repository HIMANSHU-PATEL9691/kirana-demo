import { createFileRoute } from "@tanstack/react-router";
import { PackagePlus, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { purchases } from "@/lib/erp-data";

export const Route = createFileRoute("/_app/purchases")({
  head: () => ({ meta: [{ title: "Purchases — Smart Kirana" }, { name: "description", content: "Purchase orders and supplier invoices." }] }),
  component: PurchasesPage,
});

function PurchasesPage() {
  const total = purchases.reduce((s, p) => s + p.amount, 0);
  const pending = purchases.filter((p) => p.status === "Pending").reduce((s, p) => s + p.amount, 0);
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Purchases</h1>
          <p className="text-sm text-muted-foreground">Track purchase orders from your suppliers.</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-1" /> New Purchase</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card><CardContent className="pt-5"><div className="text-xs text-muted-foreground">Orders (30d)</div><div className="text-2xl font-semibold flex items-center gap-2 mt-1"><PackagePlus className="h-5 w-5 text-primary" />{purchases.length}</div></CardContent></Card>
        <Card><CardContent className="pt-5"><div className="text-xs text-muted-foreground">Total Value</div><div className="text-2xl font-semibold mt-1">₹{total.toLocaleString("en-IN")}</div></CardContent></Card>
        <Card><CardContent className="pt-5"><div className="text-xs text-muted-foreground">Unpaid</div><div className="text-2xl font-semibold text-destructive mt-1">₹{pending.toLocaleString("en-IN")}</div></CardContent></Card>
      </div>

      <Card><CardContent className="pt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>PO Number</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead className="text-right">Items</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {purchases.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs">{p.id}</TableCell>
                <TableCell>{p.date}</TableCell>
                <TableCell className="font-medium">{p.supplier}</TableCell>
                <TableCell className="text-right">{p.items}</TableCell>
                <TableCell className="text-right">₹{p.amount.toLocaleString("en-IN")}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "Paid" ? "secondary" : "destructive"}>{p.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
}
