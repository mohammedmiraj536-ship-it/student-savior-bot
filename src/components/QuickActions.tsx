import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Utensils, BookOpen, Settings } from "lucide-react";

interface QuickActionsProps {
  onQuickAction: (action: string) => void;
}

const quickActions = [
  { icon: Calendar, label: "Class Schedule", action: "What's my class schedule for today?" },
  { icon: Utensils, label: "Dining Hours", action: "What are the dining hall hours?" },
  { icon: BookOpen, label: "Library Info", action: "Tell me about library services and hours" },
  { icon: MapPin, label: "Campus Map", action: "Help me find buildings and facilities on campus" },
  { icon: Settings, label: "Admin Help", action: "I need help with administrative procedures" },
];

export const QuickActions = ({ onQuickAction }: QuickActionsProps) => {
  return (
    <div className="p-4 border-b border-border bg-gradient-campus">
      <h3 className="text-sm font-medium text-foreground mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {quickActions.map((action, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => onQuickAction(action.action)}
            className="justify-start h-auto p-3 bg-background/50 hover:bg-background border-border/50"
          >
            <action.icon className="h-4 w-4 mr-2 text-primary" />
            <span className="text-xs font-medium">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};