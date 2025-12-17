import { useState, useEffect } from "react";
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
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Search, FileText, Download, Eye, Pill, TestTube, Stethoscope, Plus, Edit, Trash2 } from "lucide-react";
import { dataService, MedicalRecord, Patient, Doctor } from "@/services/dataService";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const MedicalRecords = () => {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [editingRecord, setEditingRecord] = useState<MedicalRecord | null>(null);
  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    recordType: "Diagnosis" as "Diagnosis" | "Prescription" | "Lab Result",
    diagnosis: "",
    medication: "",
    dosage: "",
    labResults: "",
    notes: "",
    startDate: "",
    endDate: "",
    status: "Active" as "Active" | "Completed" | "Archived",
    date: new Date().toISOString().split('T')[0],
  });
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setRecords(dataService.getRecords());
    setPatients(dataService.getPatients());
    setDoctors(dataService.getDoctors());
  };

  const filteredRecords = records.filter(
    (record) =>
      record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (record.diagnosis && record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (record.medication && record.medication.toLowerCase().includes(searchTerm.toLowerCase()))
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

  const handleAdd = () => {
    setEditingRecord(null);
    setFormData({
      patientId: "",
      doctorId: "",
      recordType: "Diagnosis",
      diagnosis: "",
      medication: "",
      dosage: "",
      labResults: "",
      notes: "",
      startDate: "",
      endDate: "",
      status: "Active",
      date: new Date().toISOString().split('T')[0],
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (record: MedicalRecord) => {
    setEditingRecord(record);
    setFormData({
      patientId: record.patientId,
      doctorId: record.doctorId,
      recordType: record.recordType,
      diagnosis: record.diagnosis || "",
      medication: record.medication || "",
      dosage: record.dosage || "",
      labResults: record.labResults || "",
      notes: record.notes || "",
      startDate: record.startDate || "",
      endDate: record.endDate || "",
      status: record.status,
      date: record.date,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedRecord) {
      const success = dataService.deleteRecord(selectedRecord.id);
      if (success) {
        toast({
          title: "Success",
          description: "Medical record deleted successfully",
        });
        loadData();
      } else {
        toast({
          title: "Error",
          description: "Failed to delete record",
          variant: "destructive",
        });
      }
      setIsDeleteDialogOpen(false);
      setSelectedRecord(null);
    }
  };

  const handleSubmit = () => {
    if (!formData.patientId || !formData.doctorId) {
      toast({
        title: "Validation Error",
        description: "Please select patient and doctor",
        variant: "destructive",
      });
      return;
    }

    if (formData.recordType === "Diagnosis" && !formData.diagnosis) {
      toast({
        title: "Validation Error",
        description: "Please enter diagnosis",
        variant: "destructive",
      });
      return;
    }

    if (formData.recordType === "Prescription" && (!formData.medication || !formData.dosage)) {
      toast({
        title: "Validation Error",
        description: "Please enter medication and dosage",
        variant: "destructive",
      });
      return;
    }

    if (formData.recordType === "Lab Result" && !formData.labResults) {
      toast({
        title: "Validation Error",
        description: "Please enter lab results",
        variant: "destructive",
      });
      return;
    }

    try {
      const patient = patients.find(p => p.id === formData.patientId);
      const doctor = doctors.find(d => d.id === formData.doctorId);
      
      if (!patient || !doctor) {
        toast({
          title: "Error",
          description: "Patient or doctor not found",
          variant: "destructive",
        });
        return;
      }

      const recordData: Omit<MedicalRecord, 'id' | 'createdAt'> = {
        patientId: formData.patientId,
        patientName: patient.name,
        doctorId: formData.doctorId,
        doctorName: doctor.name,
        recordType: formData.recordType,
        date: formData.date,
        status: formData.status,
        diagnosis: formData.diagnosis || undefined,
        medication: formData.medication || undefined,
        dosage: formData.dosage || undefined,
        labResults: formData.labResults || undefined,
        notes: formData.notes || undefined,
        startDate: formData.startDate || undefined,
        endDate: formData.endDate || undefined,
      };

      if (editingRecord) {
        const updated = dataService.updateRecord(editingRecord.id, recordData);
        if (updated) {
          toast({
            title: "Success",
            description: "Medical record updated successfully",
          });
          loadData();
        }
      } else {
        dataService.addRecord(recordData);
        toast({
          title: "Success",
          description: "Medical record added successfully",
        });
        loadData();
      }
      setIsDialogOpen(false);
      setEditingRecord(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save record",
        variant: "destructive",
      });
    }
  };

  const diagnoses = records.filter(r => r.recordType === "Diagnosis");
  const prescriptions = records.filter(r => r.recordType === "Prescription");
  const labResults = records.filter(r => r.recordType === "Lab Result");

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
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={handleAdd}>
              <Plus className="w-4 h-4" />
              New Record
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingRecord ? "Edit Medical Record" : "New Medical Record"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient *</Label>
                  <Select
                    value={formData.patientId}
                    onValueChange={(value) => setFormData({ ...formData, patientId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doctor">Doctor *</Label>
                  <Select
                    value={formData.doctorId}
                    onValueChange={(value) => setFormData({ ...formData, doctorId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="recordType">Record Type *</Label>
                  <Select
                    value={formData.recordType}
                    onValueChange={(value: "Diagnosis" | "Prescription" | "Lab Result") =>
                      setFormData({ ...formData, recordType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Diagnosis">Diagnosis</SelectItem>
                      <SelectItem value="Prescription">Prescription</SelectItem>
                      <SelectItem value="Lab Result">Lab Result</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              {formData.recordType === "Diagnosis" && (
                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Diagnosis *</Label>
                  <Textarea
                    id="diagnosis"
                    placeholder="Enter diagnosis details..."
                    value={formData.diagnosis}
                    onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                    rows={3}
                  />
                </div>
              )}

              {formData.recordType === "Prescription" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="medication">Medication *</Label>
                      <Input
                        id="medication"
                        placeholder="e.g., Metformin 500mg"
                        value={formData.medication}
                        onChange={(e) => setFormData({ ...formData, medication: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dosage">Dosage *</Label>
                      <Input
                        id="dosage"
                        placeholder="e.g., 2x daily"
                        value={formData.dosage}
                        onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      />
                    </div>
                  </div>
                </>
              )}

              {formData.recordType === "Lab Result" && (
                <div className="space-y-2">
                  <Label htmlFor="labResults">Lab Results *</Label>
                  <Textarea
                    id="labResults"
                    placeholder="Enter lab results..."
                    value={formData.labResults}
                    onChange={(e) => setFormData({ ...formData, labResults: e.target.value })}
                    rows={4}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Additional notes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: "Active" | "Completed" | "Archived") =>
                    setFormData({ ...formData, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {editingRecord ? "Update" : "Add"} Record
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
              {filteredRecords.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No records found
                  </TableCell>
                </TableRow>
              ) : (
                filteredRecords.map((record, index) => (
                  <TableRow
                    key={record.id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {record.patientName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{record.patientName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="gap-1">
                        {getRecordIcon(record.recordType)}
                        {record.recordType}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {record.doctorName}
                    </TableCell>
                    <TableCell className="font-medium">
                      {record.diagnosis || record.medication || record.labResults || "N/A"}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {format(new Date(record.date), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          record.status === "Active"
                            ? "badge-success"
                            : record.status === "Completed"
                            ? "badge-info"
                            : "badge-destructive"
                        }
                      >
                        {record.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => handleEdit(record)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 text-destructive"
                          onClick={() => handleDelete(record)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="diagnoses">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead className="hidden md:table-cell">Doctor</TableHead>
                <TableHead>Diagnosis</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {diagnoses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No diagnoses found
                  </TableCell>
                </TableRow>
              ) : (
                diagnoses.map((record, index) => (
                  <TableRow key={record.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {record.patientName.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{record.patientName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {record.doctorName}
                    </TableCell>
                    <TableCell className="font-medium">{record.diagnosis}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {format(new Date(record.date), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell>
                      <span className={record.status === "Active" ? "badge-success" : "badge-info"}>
                        {record.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => handleEdit(record)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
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
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prescriptions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No prescriptions found
                  </TableCell>
                </TableRow>
              ) : (
                prescriptions.map((prescription, index) => (
                  <TableRow key={prescription.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {prescription.patientName.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{prescription.patientName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{prescription.medication}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {prescription.dosage}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {prescription.doctorName}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {prescription.startDate && (
                          <p>{format(new Date(prescription.startDate), "MMM dd, yyyy")}</p>
                        )}
                        {prescription.endDate && (
                          <p className="text-muted-foreground">to {format(new Date(prescription.endDate), "MMM dd, yyyy")}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="badge-success">{prescription.status}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => handleEdit(prescription)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="labs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead className="hidden md:table-cell">Doctor</TableHead>
                <TableHead>Lab Results</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {labResults.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No lab results found
                  </TableCell>
                </TableRow>
              ) : (
                labResults.map((record, index) => (
                  <TableRow key={record.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {record.patientName.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{record.patientName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {record.doctorName}
                    </TableCell>
                    <TableCell className="font-medium max-w-md truncate">{record.labResults}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {format(new Date(record.date), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell>
                      <span className={record.status === "Active" ? "badge-success" : "badge-info"}>
                        {record.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => handleEdit(record)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this medical record. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
};

export default MedicalRecords;
