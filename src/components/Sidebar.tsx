import { useState } from 'react';
import { 
  ChevronLeft, ChevronRight, LayoutDashboard, 
  Users, FlaskConical, ClipboardList, Settings, LogOut 
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

// Creamos el tipo para SidebarItem props
interface SidebarItemProps {
  icon: React.ComponentType<{ size: number; strokeWidth?: number }>;
  label: string;
  to: string;
  expanded: boolean;
}

const SidebarItem = ({ icon: Icon, label, to, expanded } : SidebarItemProps) => {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className={`
        flex items-center py-3 px-3 my-1 font-medium rounded-lg cursor-pointer
        transition-colors group relative
        ${active 
          ? "bg-blue-100 text-blue-700" 
          : "hover:bg-blue-50 text-slate-600"}
      `}
    >
      <Icon size={22} strokeWidth={2} />
      <span className={`overflow-hidden transition-all duration-300 ${expanded ? "w-44 ml-3" : "w-0"}`}>
        {label}
      </span>

      {!expanded && (
        <div className={`
          absolute left-full rounded-md px-2 py-1 ml-6
          bg-blue-700 text-white text-sm
          invisible opacity-20 -translate-x-3 transition-all
          group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
          z-50 whitespace-nowrap
        `}>
          {label}
        </div>
      )}
    </Link>
  );
};

export default function Sidebar() {
  const [expanded, setExpanded] = useState(true);

  return (
    <aside className={`h-screen sticky top-0 bg-white border-r border-slate-200 transition-all duration-300 flex flex-col shadow-sm ${expanded ? "w-64" : "w-20"}`}>
      <div className="p-4 pb-2 flex justify-between items-center">
        <div className={`flex items-center gap-2 overflow-hidden transition-all ${expanded ? "w-32" : "w-0"}`}>
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <FlaskConical className="text-white" size={18} />
          </div>
          <span className="font-bold text-slate-800 text-lg">LabSystem</span>
        </div>
        <button
          onClick={() => setExpanded(curr => !curr)}
          className="cursor-pointer p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600"
        >
          {expanded ? <ChevronLeft size={20}/> : <ChevronRight size={20}/>}
        </button>
      </div>

      <nav className="flex-1 px-3 mt-4">
        <SidebarItem icon={LayoutDashboard} label="Dashboard" to="/dashboard" expanded={expanded} />
        <SidebarItem icon={Users} label="Pacientes" to="/patients" expanded={expanded} />
        <SidebarItem icon={ClipboardList} label="Órdenes" to="/orders" expanded={expanded} />
        <SidebarItem icon={FlaskConical} label="Catálogo" to="/catalog" expanded={expanded} />
        <hr className="my-3 border-slate-100" />
        <SidebarItem icon={Settings} label="Configuración" to="/settings" expanded={expanded} />
      </nav>

      <div className="border-t border-slate-100 p-3">
        <button 
          onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
          className="flex items-center w-full py-3 px-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors group relative"
        >
          <LogOut size={22} />
          <span className={`cursor-pointer overflow-hidden transition-all ${expanded ? "w-44 ml-3" : "w-0"}`}>Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}