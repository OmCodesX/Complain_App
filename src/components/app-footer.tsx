import { Home, User, Settings, HelpCircle, FileText } from "lucide-react";
import { Button } from "./ui/button";

interface AppFooterProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function AppFooter({ currentPage, onPageChange }: AppFooterProps) {
  const footerItems = [
    { icon: Home, label: "Home", page: "home" },
    { icon: FileText, label: "My Complaints", page: "complaints" },
    { icon: User, label: "Profile", page: "profile" },
    { icon: Settings, label: "Settings", page: "settings" },
    { icon: HelpCircle, label: "Help", page: "help" },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="flex justify-around items-center py-2 px-4">
        {footerItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.page;
          return (
            <Button
              key={item.label}
              variant="ghost"
              size="sm"
              onClick={() => onPageChange(item.page)}
              className={`flex flex-col items-center gap-1 h-auto p-2 ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </footer>
  );
}