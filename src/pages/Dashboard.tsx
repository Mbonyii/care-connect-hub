import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { AppointmentList } from "@/components/dashboard/AppointmentList";
import { RecentPatients } from "@/components/dashboard/RecentPatients";
import { Users, UserCog, Calendar, FileText, TrendingUp, Activity } from "lucide-react";

const Dashboard = () => {
  return (
    <AppLayout
      title="Dashboard"
      subtitle="Welcome back! Here's what's happening today."
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Patients"
          value="2,845"
          icon={<Users className="w-6 h-6" />}
          trend={{ value: 12, isPositive: true }}
          iconClassName="bg-primary/10 text-primary"
        />
        <StatCard
          title="Active Doctors"
          value="48"
          icon={<UserCog className="w-6 h-6" />}
          trend={{ value: 4, isPositive: true }}
          iconClassName="bg-info/10 text-info"
        />
        <StatCard
          title="Appointments Today"
          value="128"
          icon={<Calendar className="w-6 h-6" />}
          trend={{ value: 8, isPositive: true }}
          iconClassName="bg-success/10 text-success"
        />
        <StatCard
          title="Pending Reports"
          value="24"
          icon={<FileText className="w-6 h-6" />}
          trend={{ value: 3, isPositive: false }}
          iconClassName="bg-warning/10 text-warning"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <AppointmentList />
        <RecentPatients />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
              <Activity className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Monthly Revenue</p>
              <p className="text-2xl font-bold text-foreground">$124,500</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-success/20 flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-success" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Recovery Rate</p>
              <p className="text-2xl font-bold text-foreground">94.2%</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
              <Calendar className="w-7 h-7 text-accent" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Avg. Wait Time</p>
              <p className="text-2xl font-bold text-foreground">12 min</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
