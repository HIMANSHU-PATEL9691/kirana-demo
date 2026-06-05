import { createFileRoute } from "@tanstack/react-router";
import { Truck, Plus, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { suppliers } from "@/lib/erp-data";

export const Route = createFileRoute("/_app/suppliers")({
  head: () => ({ meta: [{ title: "Suppliers — Smart Kirana" }, { name: "description", content: "Supplier directory with GSTIN and payables." }] }),
  component: SuppliersPage,
});

function SuppliersPage() {
  const totalPayable = suppliers.reduce((s, x) => s + x.payable, 0);
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Suppliers</h1>
          <p className="text-sm text-muted-foreground">Vendor directory, GSTIN and outstanding payables.</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-1" /> Add Supplier</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card><CardContent className="pt-5"><div className="text-xs text-muted-foreground">Total Suppliers</div><div className="text-2xl font-semibold flex items-center gap-2 mt-1"><Truck className="h-5 w-5 text-primary" />{suppliers.length}</div></CardContent></Card>
        <Card><CardContent className="pt-5"><div className="text-xs text-muted-foreground">Total Payable</div><div className="text-2xl font-semibold text-destructive mt-1">₹{totalPayable.toLocaleString("en-IN")}</div></CardContent></Card>
        <Card><CardContent className="pt-5"><div className="text-xs text-muted-foreground">With Dues</div><div className="text-2xl font-semibold mt-1">{suppliers.filter((s) => s.payable > 0).length}</div></CardContent></Card>
      </div>

      <Card><CardContent className="pt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Supplier</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>GSTIN</TableHead>
              <TableHead className="text-right">Payable</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {suppliers.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell>{s.contact}</TableCell>
                <TableCell className="text-muted-foreground"><span className="inline-flex items-center gap-1"><Phone className="h-3 w-3" />{s.phone}</span></TableCell>
                <TableCell className="font-mono text-xs">{s.gstin}</TableCell>
                <TableCell className="text-right">
                  {s.payable > 0 ? <Badge variant="destructive">₹{s.payable.toLocaleString("en-IN")}</Badge> : <Badge variant="secondary">Clear</Badge>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
}
