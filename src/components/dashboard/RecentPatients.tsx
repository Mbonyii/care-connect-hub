import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye } from "lucide-react";

const patients = [
  {
    id: 1,
    name: "Alice Thompson",
    age: 34,
    gender: "Female",
    lastVisit: "Dec 15, 2024",
    condition: "Diabetes",
    status: "Active",
  },
  {
    id: 2,
    name: "James Wilson",
    age: 45,
    gender: "Male",
    lastVisit: "Dec 14, 2024",
    condition: "Hypertension",
    status: "Active",
  },
  {
    id: 3,
    name: "Sophie Brown",
    age: 28,
    gender: "Female",
    lastVisit: "Dec 13, 2024",
    condition: "General Check-up",
    status: "Recovered",
  },
  {
    id: 4,
    name: "Michael Lee",
    age: 52,
    gender: "Male",
    lastVisit: "Dec 12, 2024",
    condition: "Cardiac",
    status: "Active",
  },
];

export function RecentPatients() {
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
              <th className="pb-3 font-medium hidden md:table-cell">Condition</th>
              <th className="pb-3 font-medium hidden lg:table-cell">Last Visit</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => (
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
                  {patient.condition}
                </td>
                <td className="py-4 text-muted-foreground hidden lg:table-cell">
                  {patient.lastVisit}
                </td>
                <td className="py-4">
                  <span
                    className={
                      patient.status === "Active"
                        ? "badge-info"
                        : "badge-success"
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
