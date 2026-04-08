import { useState, useRef, useEffect } from "react";
import { useSendChatMessage } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { ChatMessageRole, ChatReplyRole } from "@workspace/api-zod";

type Message = {
  id: string;
  role: ChatMessageRole | ChatReplyRole;
  content: string;
  timestamp: Date;
};

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      content: "Manufacturing Intelligence System online. How can I assist with quality control today?",
      timestamp: new Date(),
    }
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const sendMessage = useSendChatMessage();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || sendMessage.isPending) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    sendMessage.mutate(
      { data: { message: userMsg.content, role: "user" } },
      {
        onSuccess: (data) => {
          setMessages(prev => [
            ...prev,
            {
              id: Date.now().toString(),
              role: data.role,
              content: data.reply,
              timestamp: new Date(data.timestamp),
            }
          ]);
        },
        onError: () => {
          setMessages(prev => [
            ...prev,
            {
              id: Date.now().toString(),
              role: "assistant",
              content: "ERR: Connection to Intelligence Core failed. Please retry.",
              timestamp: new Date(),
            }
          ]);
        }
      }
    );
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight mb-1 font-mono uppercase">AI Assistant</h1>
        <p className="text-muted-foreground">Query system data and diagnostic procedures.</p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden">
        <CardHeader className="border-b border-border/50 py-3 bg-muted/20">
          <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Bot className="w-4 h-4" /> Comm Link: Active
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 p-0 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center ${
                  msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground border border-border/50"
                }`}>
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`max-w-[80%] rounded-lg p-3 ${
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted/50 border border-border/50 font-mono text-sm"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {sendMessage.isPending && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center bg-secondary text-secondary-foreground border border-border/50">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="max-w-[80%] rounded-lg p-3 bg-muted/50 border border-border/50 flex items-center gap-2 text-muted-foreground text-sm font-mono">
                  <Loader2 className="w-3 h-3 animate-spin" /> processing...
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-muted/10 border-t border-border/50">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                placeholder="Enter query command..." 
                className="font-mono bg-background"
                disabled={sendMessage.isPending}
                data-testid="input-chat-message"
              />
              <Button type="submit" disabled={!input.trim() || sendMessage.isPending} data-testid="button-send-chat">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
