import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSendMessage, disabled }: ChatInputProps) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4 border-t border-border bg-background">
      <Input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask about campus services, schedules, dining, or facilities..."
        disabled={disabled}
        className="flex-1 focus-visible:ring-1 focus-visible:ring-primary"
      />
      <Button
        type="submit"
        disabled={!message.trim() || disabled}
        className="bg-primary hover:bg-primary-hover text-primary-foreground"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
};