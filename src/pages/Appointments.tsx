import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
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
import { Plus, Search, Clock, CheckCircle, XCircle, Calendar as CalendarIcon, Edit, Check, X } from "lucide-react";
import { dataService, Appointment, Patient, Doctor } from "@/services/dataService";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const Appointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    date: new Date().toISOString().split('T')[0],
    time: "09:00",
    type: "Check-up" as "Check-up" | "Follow-up" | "Consultation" | "Lab Results" | "Emergency",
    notes: "",
    status: "Pending" as "Pending" | "Confirmed" | "Cancelled" | "Completed",
  });
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAppointments(dataService.getAppointments());
    setPatients(dataService.getPatients());
    setDoctors(dataService.getDoctors());
  };

  const filteredAppointments = appointments.filter(
    (appointment) =>
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "badge-success";
      case "Pending":
        return "badge-warning";
      case "Cancelled":
        return "badge-destructive";
      case "Completed":
        return "badge-info";
      default:
        return "badge-info";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmed":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "Pending":
        return <Clock className="w-4 h-4 text-warning" />;
      case "Cancelled":
        return <XCircle className="w-4 h-4 text-destructive" />;
      case "Completed":
        return <CheckCircle className="w-4 h-4 text-info" />;
      default:
        return null;
    }
  };

  const handleAdd = () => {
    setFormData({
      patientId: "",
      doctorId: "",
      date: new Date().toISOString().split('T')[0],
      time: "09:00",
      type: "Check-up",
      notes: "",
      status: "Pending",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.patientId || !formData.doctorId || !formData.date || !formData.time) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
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

      dataService.addAppointment({
        patientId: formData.patientId,
        patientName: patient.name,
        doctorId: formData.doctorId,
        doctorName: doctor.name,
        date: formData.date,
        time: formData.time,
        type: formData.type,
        status: formData.status,
        notes: formData.notes || undefined,
      });

      toast({
        title: "Success",
        description: "Appointment booked successfully",
      });
      loadData();
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to book appointment",
        variant: "destructive",
      });
    }
  };

  const handleStatusUpdate = (appointmentId: string, newStatus: Appointment['status']) => {
    const updated = dataService.updateAppointment(appointmentId, { status: newStatus });
    if (updated) {
      toast({
        title: "Success",
        description: `Appointment ${newStatus.toLowerCase()} successfully`,
      });
      loadData();
    }
  };

  const todayAppointments = appointments.filter(a => a.date === new Date().toISOString().split('T')[0]);
  const confirmedCount = todayAppointments.filter(a => a.status === "Confirmed").length;
  const pendingCount = todayAppointments.filter(a => a.status === "Pending").length;
  const cancelledCount = todayAppointments.filter(a => a.status === "Cancelled").length;

  return (
    <AppLayout title="Appointment Management" subtitle="Schedule and manage appointments">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar Sidebar */}
        <div className="xl:col-span-1">
          <div className="stat-card">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-primary" />
              Select Date
            </h3>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
            />
            <div className="mt-4 pt-4 border-t border-border">
              <h4 className="text-sm font-medium text-foreground mb-3">Quick Stats</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Today's Total</span>
                  <span className="font-medium text-foreground">{todayAppointments.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Confirmed</span>
                  <span className="font-medium text-success">{confirmedCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pending</span>
                  <span className="font-medium text-warning">{pendingCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cancelled</span>
                  <span className="font-medium text-destructive">{cancelledCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Appointments List */}
        <div className="xl:col-span-3">
          {/* Actions Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient or doctor..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2" onClick={handleAdd}>
                  <Plus className="w-4 h-4" />
                  Book Appointment
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Book New Appointment</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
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
                            {patient.name} ({patient.id})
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
                            {doctor.name} - {doctor.specialization}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Time *</Label>
                      <Select
                        value={formData.time}
                        onValueChange={(value) => setFormData({ ...formData, time: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="09:00">09:00 AM</SelectItem>
                          <SelectItem value="09:30">09:30 AM</SelectItem>
                          <SelectItem value="10:00">10:00 AM</SelectItem>
                          <SelectItem value="10:30">10:30 AM</SelectItem>
                          <SelectItem value="11:00">11:00 AM</SelectItem>
                          <SelectItem value="11:30">11:30 AM</SelectItem>
                          <SelectItem value="12:00">12:00 PM</SelectItem>
                          <SelectItem value="13:00">01:00 PM</SelectItem>
                          <SelectItem value="14:00">02:00 PM</SelectItem>
                          <SelectItem value="15:00">03:00 PM</SelectItem>
                          <SelectItem value="16:00">04:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Appointment Type *</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value: Appointment['type']) => setFormData({ ...formData, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Check-up">Check-up</SelectItem>
                        <SelectItem value="Follow-up">Follow-up</SelectItem>
                        <SelectItem value="Consultation">Consultation</SelectItem>
                        <SelectItem value="Lab Results">Lab Results</SelectItem>
                        <SelectItem value="Emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Additional notes..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={3}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmit}>Book Appointment</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="all" className="stat-card">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead className="hidden md:table-cell">Doctor</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead className="hidden lg:table-cell">Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAppointments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No appointments found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAppointments.map((appointment, index) => (
                      <TableRow
                        key={appointment.id}
                        className="animate-slide-up"
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {appointment.patientName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{appointment.patientName}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">
                          {appointment.doctorName}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{format(new Date(appointment.date), "MMM dd, yyyy")}</p>
                            <p className="text-xs text-muted-foreground">{appointment.time}</p>
                          </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <span className="badge-info">{appointment.type}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(appointment.status)}
                            <span className={getStatusStyle(appointment.status)}>
                              {appointment.status}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            {appointment.status === "Pending" && (
                              <>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="w-8 h-8 text-success"
                                  onClick={() => handleStatusUpdate(appointment.id, "Confirmed")}
                                >
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="w-8 h-8 text-destructive"
                                  onClick={() => handleStatusUpdate(appointment.id, "Cancelled")}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                            {appointment.status === "Confirmed" && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="w-8 h-8 text-info"
                                onClick={() => handleStatusUpdate(appointment.id, "Completed")}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="confirmed">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead className="hidden md:table-cell">Doctor</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead className="hidden lg:table-cell">Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAppointments.filter(a => a.status === "Confirmed").length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No confirmed appointments
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAppointments
                      .filter(a => a.status === "Confirmed")
                      .map((appointment, index) => (
                        <TableRow key={appointment.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {appointment.patientName.split(" ").map((n) => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium">{appointment.patientName}</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-muted-foreground">
                            {appointment.doctorName}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{format(new Date(appointment.date), "MMM dd, yyyy")}</p>
                              <p className="text-xs text-muted-foreground">{appointment.time}</p>
                            </div>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            <span className="badge-info">{appointment.type}</span>
                          </TableCell>
                          <TableCell>
                            <span className={getStatusStyle(appointment.status)}>{appointment.status}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8 text-info"
                              onClick={() => handleStatusUpdate(appointment.id, "Completed")}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="pending">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead className="hidden md:table-cell">Doctor</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead className="hidden lg:table-cell">Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAppointments.filter(a => a.status === "Pending").length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No pending appointments
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAppointments
                      .filter(a => a.status === "Pending")
                      .map((appointment, index) => (
                        <TableRow key={appointment.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {appointment.patientName.split(" ").map((n) => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium">{appointment.patientName}</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-muted-foreground">
                            {appointment.doctorName}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{format(new Date(appointment.date), "MMM dd, yyyy")}</p>
                              <p className="text-xs text-muted-foreground">{appointment.time}</p>
                            </div>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            <span className="badge-info">{appointment.type}</span>
                          </TableCell>
                          <TableCell>
                            <span className={getStatusStyle(appointment.status)}>{appointment.status}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="w-8 h-8 text-success"
                                onClick={() => handleStatusUpdate(appointment.id, "Confirmed")}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="w-8 h-8 text-destructive"
                                onClick={() => handleStatusUpdate(appointment.id, "Cancelled")}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="cancelled">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead className="hidden md:table-cell">Doctor</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead className="hidden lg:table-cell">Type</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAppointments.filter(a => a.status === "Cancelled").length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No cancelled appointments
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAppointments
                      .filter(a => a.status === "Cancelled")
                      .map((appointment, index) => (
                        <TableRow key={appointment.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {appointment.patientName.split(" ").map((n) => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium">{appointment.patientName}</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-muted-foreground">
                            {appointment.doctorName}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{format(new Date(appointment.date), "MMM dd, yyyy")}</p>
                              <p className="text-xs text-muted-foreground">{appointment.time}</p>
                            </div>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            <span className="badge-info">{appointment.type}</span>
                          </TableCell>
                          <TableCell>
                            <span className={getStatusStyle(appointment.status)}>{appointment.status}</span>
                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppLayout>
  );
};

export default Appointments;
