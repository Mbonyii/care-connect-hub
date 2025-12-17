import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { dataService, Patient } from "@/services/dataService";
import { format } from "date-fns";

export function RecentPatients() {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = () => {
    const allPatients = dataService.getPatients();
    const recent = allPatients
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 4);
    setPatients(recent);
  };

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Patients</h3>
        <Button variant="ghost" size="sm" className="text-primary">
          View All
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-muted-foreground border-b border-border">
              <th className="pb-3 font-medium">Patient</th>
              <th className="pb-3 font-medium">Age</th>
              <th className="pb-3 font-medium hidden md:table-cell">Blood Type</th>
              <th className="pb-3 font-medium hidden lg:table-cell">Last Visit</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-muted-foreground">
                  No patients found
                </td>
              </tr>
            ) : (
              patients.map((patient, index) => (
                <tr
                  key={patient.id}
                  className="table-row animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                          {patient.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{patient.name}</p>
                        <p className="text-xs text-muted-foreground">{patient.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-muted-foreground">{patient.age}</td>
                  <td className="py-4 text-muted-foreground hidden md:table-cell">
                    {patient.bloodType}
                  </td>
                  <td className="py-4 text-muted-foreground hidden lg:table-cell">
                    {patient.lastVisit
                      ? format(new Date(patient.lastVisit), "MMM dd, yyyy")
                      : "N/A"}
                  </td>
                  <td className="py-4">
                    <span
                      className={
                        patient.status === "Active"
                          ? "badge-info"
                          : patient.status === "Recovered"
                          ? "badge-success"
                          : "badge-destructive"
                      }
                    >
                      {patient.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="icon" className="w-8 h-8">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
