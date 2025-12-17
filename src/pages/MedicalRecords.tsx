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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, FileText, Download, Eye, Pill, TestTube, Stethoscope } from "lucide-react";

const recordsData = [
  {
    id: "R001",
    patient: "Alice Thompson",
    recordType: "Diagnosis",
    doctor: "Dr. Sarah Wilson",
    date: "Dec 15, 2024",
    diagnosis: "Type 2 Diabetes",
    status: "Active",
  },
  {
    id: "R002",
    patient: "James Wilson",
    recordType: "Lab Result",
    doctor: "Dr. Michael Chen",
    date: "Dec 14, 2024",
    diagnosis: "Blood Work",
    status: "Completed",
  },
  {
    id: "R003",
    patient: "Sophie Brown",
    recordType: "Prescription",
    doctor: "Dr. Sarah Wilson",
    date: "Dec 13, 2024",
    diagnosis: "Hypertension Medication",
    status: "Active",
  },
  {
    id: "R004",
    patient: "Michael Lee",
    recordType: "Diagnosis",
    doctor: "Dr. James Brown",
    date: "Dec 12, 2024",
    diagnosis: "Cardiac Arrhythmia",
    status: "Active",
  },
  {
    id: "R005",
    patient: "Emma Davis",
    recordType: "Lab Result",
    doctor: "Dr. Emily Davis",
    date: "Dec 11, 2024",
    diagnosis: "X-Ray Results",
    status: "Completed",
  },
];

const prescriptionsData = [
  {
    id: "PR001",
    patient: "Alice Thompson",
    medication: "Metformin 500mg",
    dosage: "2x daily",
    doctor: "Dr. Sarah Wilson",
    startDate: "Dec 15, 2024",
    endDate: "Mar 15, 2025",
    status: "Active",
  },
  {
    id: "PR002",
    patient: "Sophie Brown",
    medication: "Lisinopril 10mg",
    dosage: "1x daily",
    doctor: "Dr. Sarah Wilson",
    startDate: "Dec 13, 2024",
    endDate: "Jun 13, 2025",
    status: "Active",
  },
  {
    id: "PR003",
    patient: "Michael Lee",
    medication: "Aspirin 81mg",
    dosage: "1x daily",
    doctor: "Dr. James Brown",
    startDate: "Dec 12, 2024",
    endDate: "Dec 12, 2025",
    status: "Active",
  },
];

const MedicalRecords = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecords = recordsData.filter(
    (record) =>
      record.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRecordIcon = (type: string) => {
    switch (type) {
      case "Diagnosis":
        return <Stethoscope className="w-4 h-4" />;
      case "Lab Result":
        return <TestTube className="w-4 h-4" />;
      case "Prescription":
        return <Pill className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <AppLayout title="Medical Records" subtitle="Manage diagnoses, prescriptions, and lab results">
      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search records by patient or diagnosis..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="gap-2">
          <FileText className="w-4 h-4" />
          New Record
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="stat-card">
        <TabsList className="mb-4">
          <TabsTrigger value="all" className="gap-2">
            <FileText className="w-4 h-4" />
            All Records
          </TabsTrigger>
          <TabsTrigger value="diagnoses" className="gap-2">
            <Stethoscope className="w-4 h-4" />
            Diagnoses
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="gap-2">
            <Pill className="w-4 h-4" />
            Prescriptions
          </TabsTrigger>
          <TabsTrigger value="labs" className="gap-2">
            <TestTube className="w-4 h-4" />
            Lab Results
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="hidden md:table-cell">Doctor</TableHead>
                <TableHead>Details</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record, index) => (
                <TableRow
                  key={record.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {record.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{record.patient}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1">
                      {getRecordIcon(record.recordType)}
                      {record.recordType}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {record.doctor}
                  </TableCell>
                  <TableCell className="font-medium">{record.diagnosis}</TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {record.date}
                  </TableCell>
                  <TableCell>
                    <span
                      className={
                        record.status === "Active" ? "badge-success" : "badge-info"
                      }
                    >
                      {record.status}
                    </span>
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

        <TabsContent value="diagnoses">
          <p className="text-muted-foreground text-center py-8">Diagnoses records view</p>
        </TabsContent>

        <TabsContent value="prescriptions">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead className="hidden md:table-cell">Dosage</TableHead>
                <TableHead className="hidden lg:table-cell">Doctor</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prescriptionsData.map((prescription, index) => (
                <TableRow
                  key={prescription.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {prescription.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{prescription.patient}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{prescription.medication}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {prescription.dosage}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {prescription.doctor}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>{prescription.startDate}</p>
                      <p className="text-muted-foreground">to {prescription.endDate}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="badge-success">{prescription.status}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="labs">
          <p className="text-muted-foreground text-center py-8">Lab results view</p>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
};

export default MedicalRecords;
