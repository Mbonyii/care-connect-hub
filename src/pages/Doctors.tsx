import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, Mail, Phone, Calendar, Star, Clock } from "lucide-react";

const doctorsData = [
  {
    id: "D001",
    name: "Dr. Sarah Wilson",
    specialization: "Cardiologist",
    email: "sarah.wilson@hospital.com",
    phone: "+1 234 567 8901",
    experience: "12 years",
    patients: 245,
    rating: 4.9,
    availability: "Mon-Fri",
    status: "Available",
  },
  {
    id: "D002",
    name: "Dr. Michael Chen",
    specialization: "Neurologist",
    email: "michael.chen@hospital.com",
    phone: "+1 234 567 8902",
    experience: "8 years",
    patients: 189,
    rating: 4.8,
    availability: "Mon-Thu",
    status: "Available",
  },
  {
    id: "D003",
    name: "Dr. James Brown",
    specialization: "Orthopedic",
    email: "james.brown@hospital.com",
    phone: "+1 234 567 8903",
    experience: "15 years",
    patients: 312,
    rating: 4.9,
    availability: "Tue-Sat",
    status: "On Leave",
  },
  {
    id: "D004",
    name: "Dr. Emily Davis",
    specialization: "Pediatrician",
    email: "emily.davis@hospital.com",
    phone: "+1 234 567 8904",
    experience: "6 years",
    patients: 156,
    rating: 4.7,
    availability: "Mon-Fri",
    status: "Available",
  },
  {
    id: "D005",
    name: "Dr. Robert Martinez",
    specialization: "Dermatologist",
    email: "robert.martinez@hospital.com",
    phone: "+1 234 567 8905",
    experience: "10 years",
    patients: 203,
    rating: 4.8,
    availability: "Wed-Sun",
    status: "Busy",
  },
  {
    id: "D006",
    name: "Dr. Jennifer Taylor",
    specialization: "General Physician",
    email: "jennifer.taylor@hospital.com",
    phone: "+1 234 567 8906",
    experience: "9 years",
    patients: 278,
    rating: 4.6,
    availability: "Mon-Sat",
    status: "Available",
  },
];

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctorsData.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Available":
        return "badge-success";
      case "Busy":
        return "badge-warning";
      case "On Leave":
        return "badge-destructive";
      default:
        return "badge-info";
    }
  };

  return (
    <AppLayout title="Doctor Management" subtitle="Manage doctor profiles and schedules">
      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search doctors by name or specialization..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Doctor</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialization" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cardiologist">Cardiologist</SelectItem>
                    <SelectItem value="neurologist">Neurologist</SelectItem>
                    <SelectItem value="orthopedic">Orthopedic</SelectItem>
                    <SelectItem value="pediatrician">Pediatrician</SelectItem>
                    <SelectItem value="dermatologist">Dermatologist</SelectItem>
                    <SelectItem value="general">General Physician</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="doctor@hospital.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+1 234 567 8900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Experience (years)</Label>
                <Input id="experience" type="number" placeholder="5" />
              </div>
              <Button className="w-full mt-4">Add Doctor</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor, index) => (
          <Card
            key={doctor.id}
            className="stat-card overflow-hidden animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-14 h-14">
                    <AvatarFallback className="bg-primary/10 text-primary text-lg">
                      {doctor.name
                        .split(" ")
                        .slice(1)
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                    <p className="text-sm text-primary">{doctor.specialization}</p>
                  </div>
                </div>
                <span className={getStatusStyle(doctor.status)}>{doctor.status}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="w-4 h-4 text-warning" />
                  <span>{doctor.rating} Rating</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{doctor.experience}</span>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{doctor.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{doctor.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{doctor.availability}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {doctor.patients} patients treated
                </span>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
};

export default Doctors;
