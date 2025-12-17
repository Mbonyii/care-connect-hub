import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Download,
  Eye,
  CreditCard,
  DollarSign,
  TrendingUp,
  Receipt,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

const invoicesData = [
  {
    id: "INV001",
    patient: "Alice Thompson",
    service: "Cardiac Consultation",
    amount: 350.0,
    date: "Dec 15, 2024",
    dueDate: "Dec 30, 2024",
    status: "Paid",
  },
  {
    id: "INV002",
    patient: "James Wilson",
    service: "Lab Tests + Follow-up",
    amount: 520.0,
    date: "Dec 14, 2024",
    dueDate: "Dec 29, 2024",
    status: "Pending",
  },
  {
    id: "INV003",
    patient: "Sophie Brown",
    service: "General Check-up",
    amount: 150.0,
    date: "Dec 13, 2024",
    dueDate: "Dec 28, 2024",
    status: "Paid",
  },
  {
    id: "INV004",
    patient: "Michael Lee",
    service: "Emergency Care + X-Ray",
    amount: 890.0,
    date: "Dec 12, 2024",
    dueDate: "Dec 27, 2024",
    status: "Overdue",
  },
  {
    id: "INV005",
    patient: "Emma Davis",
    service: "Pediatric Consultation",
    amount: 200.0,
    date: "Dec 11, 2024",
    dueDate: "Dec 26, 2024",
    status: "Paid",
  },
];

const Billing = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInvoices = invoicesData.filter(
    (invoice) =>
      invoice.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Paid":
        return "badge-success";
      case "Pending":
        return "badge-warning";
      case "Overdue":
        return "badge-destructive";
      default:
        return "badge-info";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Paid":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "Pending":
        return <Clock className="w-4 h-4 text-warning" />;
      case "Overdue":
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  const totalRevenue = invoicesData.reduce((sum, inv) => sum + inv.amount, 0);
  const paidAmount = invoicesData
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = invoicesData
    .filter((inv) => inv.status === "Pending")
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <AppLayout title="Billing & Invoicing" subtitle="Manage bills and track payments">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Paid</p>
                <p className="text-2xl font-bold text-foreground">
                  ${paidAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-foreground">
                  ${pendingAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-info/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-info" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold text-foreground">+12.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search invoices by patient or ID..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2">
            <Receipt className="w-4 h-4" />
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Invoices Table */}
      <Tabs defaultValue="all" className="stat-card">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Invoices</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="overdue">Overdue</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead className="hidden md:table-cell">Service</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead className="hidden lg:table-cell">Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice, index) => (
                <TableRow
                  key={invoice.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {invoice.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{invoice.patient}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {invoice.service}
                  </TableCell>
                  <TableCell className="font-semibold">
                    ${invoice.amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {invoice.date}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {invoice.dueDate}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(invoice.status)}
                      <span className={getStatusStyle(invoice.status)}>
                        {invoice.status}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="paid">
          <p className="text-muted-foreground text-center py-8">Paid invoices view</p>
        </TabsContent>
        <TabsContent value="pending">
          <p className="text-muted-foreground text-center py-8">Pending invoices view</p>
        </TabsContent>
        <TabsContent value="overdue">
          <p className="text-muted-foreground text-center py-8">Overdue invoices view</p>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
};

export default Billing;
