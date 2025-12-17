import { Calendar, Clock, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const appointments = [
  {
    id: 1,
    patient: "John Smith",
    doctor: "Dr. Sarah Wilson",
    time: "09:00 AM",
    date: "Today",
    type: "Check-up",
    status: "confirmed",
  },
  {
    id: 2,
    patient: "Emily Johnson",
    doctor: "Dr. Michael Chen",
    time: "10:30 AM",
    date: "Today",
    type: "Follow-up",
    status: "pending",
  },
  {
    id: 3,
    patient: "Robert Davis",
    doctor: "Dr. Sarah Wilson",
    time: "02:00 PM",
    date: "Today",
    type: "Consultation",
    status: "confirmed",
  },
  {
    id: 4,
    patient: "Maria Garcia",
    doctor: "Dr. James Brown",
    time: "03:30 PM",
    date: "Today",
    type: "Lab Results",
    status: "confirmed",
  },
];

const statusStyles = {
  confirmed: "badge-success",
  pending: "badge-warning",
  cancelled: "badge-destructive",
};

export function AppointmentList() {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Today's Appointments
        </h3>
        <Badge variant="secondary">{appointments.length} scheduled</Badge>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment, index) => (
          <div
            key={appointment.id}
            className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                {appointment.patient
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">
                {appointment.patient}
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <User className="w-3 h-3" />
                {appointment.doctor}
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm font-medium text-foreground flex items-center gap-1 justify-end">
                <Clock className="w-3 h-3" />
                {appointment.time}
              </p>
              <span
                className={statusStyles[appointment.status as keyof typeof statusStyles]}
              >
                {appointment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
