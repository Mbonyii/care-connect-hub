import { useEffect, useState } from "react";
import { Calendar, Clock, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { dataService, Appointment } from "@/services/dataService";
import { format } from "date-fns";

const statusStyles = {
  Confirmed: "badge-success",
  Pending: "badge-warning",
  Cancelled: "badge-destructive",
  Completed: "badge-info",
};

export function AppointmentList() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    const allAppointments = dataService.getAppointments();
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = allAppointments
      .filter(a => a.date === today && (a.status === "Confirmed" || a.status === "Pending"))
      .slice(0, 4);
    setAppointments(todayAppointments);
  };

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Today's Appointments
        </h3>
        <Badge variant="secondary">{appointments.length} scheduled</Badge>
      </div>

      <div className="space-y-4">
        {appointments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No appointments scheduled for today
          </div>
        ) : (
          appointments.map((appointment, index) => (
            <div
              key={appointment.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-primary/10 text-primary text-sm">
                  {appointment.patientName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">
                  {appointment.patientName}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {appointment.doctorName}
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
          ))
        )}
      </div>
    </div>
  );
}
