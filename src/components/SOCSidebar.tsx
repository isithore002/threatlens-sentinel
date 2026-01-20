import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, 
  Scan, 
  GraduationCap, 
  LayoutDashboard, 
  FileText,
  ChevronLeft,
  ChevronRight,
  Activity,
  Radio,
  Wifi
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useThreatAlerts } from '@/hooks/useThreatAlerts';
import { ThreatAlertPanel } from '@/components/ThreatAlertPanel';
import { useSidebarState } from '@/hooks/useSidebarState';

const navItems = [
  { 
    id: 'analyzer', 
    label: 'Analyzer', 
    path: '/', 
    icon: Scan,
    description: 'Scan messages'
  },
  { 
    id: 'training', 
    label: 'Training', 
    path: '/training', 
    icon: GraduationCap,
    description: 'Learn to detect'
  },
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    path: '/dashboard', 
    icon: LayoutDashboard,
    description: 'Your progress'
  },
  { 
    id: 'reports', 
    label: 'Reports', 
    path: '/reports', 
    icon: FileText,
    description: 'Analysis history'
  },
];

export function SOCSidebar() {
  const { isCollapsed, toggleCollapsed } = useSidebarState();
  const location = useLocation();
  const { alerts, dismissAlert } = useThreatAlerts();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn(
        "fixed left-0 top-0 h-screen z-50",
        "bg-sidebar border-r border-sidebar-border",
        "flex flex-col"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative">
            <Shield className="w-8 h-8 text-primary" />
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-neon-green"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="overflow-hidden"
              >
                <span className="font-bold text-lg neon-text-cyan">FraudLens</span>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                  Security Console
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Status Indicator */}
      <div className={cn(
        "mx-3 my-4 p-3 rounded-lg",
        "bg-neon-green/10 border border-neon-green/30"
      )}>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-neon-green" />
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-neon-green">SYSTEM ONLINE</div>
              <div className="text-[10px] text-muted-foreground">All services active</div>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <div className="flex items-center gap-2 mt-2 text-[10px] text-muted-foreground">
            <Radio className="w-3 h-3 text-neon-green animate-pulse" />
            <span>Threat monitoring active</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto scrollbar-thin">
        <div className={cn(
          "text-[10px] font-medium text-muted-foreground uppercase tracking-widest mb-3",
          isCollapsed ? "text-center" : "px-3"
        )}>
          {isCollapsed ? '•••' : 'Navigation'}
        </div>
        
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              to={item.path}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-3 rounded-lg",
                "transition-all duration-200",
                isActive 
                  ? "bg-primary/20 border border-primary/30" 
                  : "hover:bg-sidebar-accent border border-transparent",
                isCollapsed && "justify-center px-2"
              )}
            >
              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-primary"
                  style={{
                    boxShadow: '0 0 10px hsl(var(--primary))',
                  }}
                />
              )}

              <div className={cn(
                "relative p-1.5 rounded-lg transition-colors",
                isActive 
                  ? "bg-primary/20 text-primary" 
                  : "text-muted-foreground group-hover:text-primary"
              )}>
                <Icon className="w-5 h-5" />
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-lg"
                    style={{
                      boxShadow: '0 0 15px hsl(var(--primary) / 0.3)',
                    }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>

              <AnimatePresence>
                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex-1 min-w-0"
                  >
                    <div className={cn(
                      "text-sm font-medium transition-colors",
                      isActive ? "text-primary" : "text-foreground group-hover:text-primary"
                    )}>
                      {item.label}
                    </div>
                    <div className="text-[10px] text-muted-foreground truncate">
                      {item.description}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className={cn(
                  "absolute left-full ml-2 px-3 py-2 rounded-lg",
                  "bg-popover border border-border",
                  "opacity-0 pointer-events-none group-hover:opacity-100",
                  "transition-opacity duration-200 z-50",
                  "whitespace-nowrap"
                )}>
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-[10px] text-muted-foreground">{item.description}</div>
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Threat Alerts Panel */}
      {!isCollapsed && alerts.length > 0 && (
        <div className="border-t border-sidebar-border">
          <ThreatAlertPanel 
            alerts={alerts} 
            isCollapsed={isCollapsed}
            onDismiss={dismissAlert}
          />
        </div>
      )}

      {/* Alert Badge for Collapsed State */}
      {isCollapsed && alerts.length > 0 && (
        <div className="mx-3 mb-2">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="flex items-center justify-center p-2 rounded-lg bg-neon-red/10 border border-neon-red/30"
          >
            <span className="text-xs font-bold text-neon-red">{alerts.length}</span>
          </motion.div>
        </div>
      )}

      {/* Network Status */}
      {!isCollapsed && (
        <div className="mx-3 mb-4 p-3 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">Network Status</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                className="h-1 rounded-full bg-neon-green/60"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Collapse Toggle */}
      <button
        onClick={toggleCollapsed}
        className={cn(
          "m-3 p-2 rounded-lg",
          "bg-sidebar-accent hover:bg-sidebar-accent/80",
          "border border-sidebar-border",
          "transition-colors duration-200",
          "flex items-center justify-center gap-2"
        )}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        ) : (
          <>
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Collapse</span>
          </>
        )}
      </button>
    </motion.aside>
  );
}
