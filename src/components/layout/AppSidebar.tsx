import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  Users,
  UserCog,
  Calendar,
  FileText,
  CreditCard,
  MessageSquare,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
} from "lucide-react";
import { cn } from "@/lib/utils";

const allNavItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/", roles: ["admin", "doctor", "patient"] },
  { title: "Patients", icon: Users, path: "/patients", roles: ["admin"] },
  { title: "Doctors", icon: UserCog, path: "/doctors", roles: ["admin"] },
  { title: "Appointments", icon: Calendar, path: "/appointments", roles: ["admin", "doctor", "patient"] },
  { title: "Medical Records", icon: FileText, path: "/records", roles: ["admin", "doctor", "patient"] },
  { title: "Billing", icon: CreditCard, path: "/billing", roles: ["admin"] },
  { title: "Feedback", icon: MessageSquare, path: "/feedback", roles: ["admin", "doctor", "patient"] },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  
  // Filter navigation items based on user role
  const navItems = allNavItems.filter(item => 
    !user || item.roles.includes(user.role)
  );

  return (
    <aside
      className={cn(
        "bg-sidebar min-h-screen flex flex-col transition-all duration-300 relative",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
          <Stethoscope className="w-6 h-6 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-sidebar-foreground font-bold text-lg leading-tight">
              HealthCare
            </h1>
            <p className="text-sidebar-foreground/60 text-xs">Admin System</p>
          </div>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    "nav-item",
                    isActive && "nav-item-active",
                    collapsed && "justify-center px-3"
                  )}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="animate-fade-in">{item.title}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-sidebar-border">
        <LogoutButton collapsed={collapsed} />
      </div>
    </aside>
  );
}

function LogoutButton({ collapsed }: { collapsed: boolean }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <button
      onClick={handleLogout}
      className={cn(
        "nav-item text-destructive hover:bg-destructive/10 w-full",
        collapsed && "justify-center px-3"
      )}
    >
      <LogOut className="w-5 h-5 flex-shrink-0" />
      {!collapsed && <span>Logout</span>}
    </button>
  );
}
