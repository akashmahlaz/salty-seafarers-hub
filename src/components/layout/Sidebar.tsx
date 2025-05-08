
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  BookOpenText,
  Video,
  Image,
  AudioLines,
  MessageSquare,
  Calendar,
  Users,
  HelpCircle,
  Info,
  Shield,
  Upload,
  FileText
} from 'lucide-react';

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  title: string;
  isActive: boolean;
}

const SidebarItem = ({ href, icon: Icon, title, isActive }: SidebarItemProps) => {
  return (
    <Button
      asChild
      variant="ghost"
      className={cn(
        "w-full justify-start px-2",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
      )}
    >
      <Link to={href} className="flex items-center space-x-3">
        <Icon className="h-5 w-5" />
        <span>{title}</span>
      </Link>
    </Button>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const routes = [
    { href: '/', icon: BookOpenText, title: 'Home' },
    { href: '/chronicles', icon: Upload, title: 'Sailors Chronicles' },
    { href: '/podcasts', icon: AudioLines, title: 'Podcasts' },
    { href: '/buzz', icon: Image, title: 'Sailors Buzz' },
    { href: '/concern', icon: MessageSquare, title: 'Share Your Concern' },
    { href: '/news', icon: Calendar, title: 'Daily News' },
    { href: '/forum', icon: Users, title: 'Forum' },
    { href: '/support', icon: HelpCircle, title: 'Support' },
    { href: '/resources', icon: FileText, title: 'Resources' },
    { href: '/about', icon: Info, title: 'About Us' },
    { href: '/platform', icon: Shield, title: 'Support Platform' },
    { href: '/voices', icon: AudioLines, title: 'Sailors\' Voices' }
  ];

  const mainRoutes = routes.slice(0, 6);
  const secondaryRoutes = routes.slice(6);

  return (
    <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-4">
        <h2 className="text-xl font-bold text-sidebar-foreground">
          Navigate
        </h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="px-3 py-2">
          <div className="space-y-1">
            {mainRoutes.map((route) => (
              <SidebarItem
                key={route.href}
                href={route.href}
                icon={route.icon}
                title={route.title}
                isActive={isActive(route.href)}
              />
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-sidebar-border">
            <h2 className="px-2 mb-2 text-xs font-semibold text-sidebar-foreground/70">
              Resources & Help
            </h2>
            <div className="space-y-1">
              {secondaryRoutes.map((route) => (
                <SidebarItem
                  key={route.href}
                  href={route.href}
                  icon={route.icon}
                  title={route.title}
                  isActive={isActive(route.href)}
                />
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
};

export default Sidebar;
