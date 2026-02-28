import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { fetchChatMessages } from "@/lib/api";

const ChatPreview = () => {
  const { data: messages = [], isLoading, isError, error } = useQuery({
    queryKey: ["chat-messages"],
    queryFn: fetchChatMessages,
  });

  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Sehatra fifanakalozana</h2>
            <p className="text-muted-foreground">Miresaha amin'ny rahalahy sy anabavy avy amin'ny sampana rehetra</p>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="bg-primary p-4 flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-primary-foreground" />
              <span className="font-medium text-primary-foreground">Resaka ankapobeny</span>
              <span className="ml-auto text-xs text-primary-foreground/60">{messages.length} hafatra</span>
            </div>
            <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Eo am-pampidirana ny resaka...</p>
              ) : isError ? (
                <p className="text-sm text-red-600">
                  Tsy voaray ny resaka: {error instanceof Error ? error.message : "Hadisoana tsy fantatra"}
                </p>
              ) : messages.length === 0 ? (
                <p className="text-sm text-muted-foreground">Mbola tsy misy hafatra.</p>
              ) : (
                messages.slice(-6).map((msg) => (
                  <div key={msg.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold-light flex items-center justify-center text-xs font-bold text-secondary-foreground flex-shrink-0">
                      {msg.author[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">{msg.author}</span>
                        <span className="text-xs text-muted-foreground">{msg.time}</span>
                      </div>
                      <p className="text-sm text-foreground/80">{msg.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-border p-4 flex gap-2">
              <input
                type="text"
                placeholder="Midira vao afaka manoratra..."
                disabled
                className="flex-1 bg-muted rounded-lg px-4 py-2 text-sm text-muted-foreground"
              />
              <Link to="/login">
                <Button variant="gold" size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatPreview;
