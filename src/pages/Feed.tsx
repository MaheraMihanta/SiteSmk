import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart, MessageCircle, Share2, Send, Image, Smile, FileText } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { createPost, fetchChatMessages, fetchPosts, sendChatMessage } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";

const Feed = () => {
  const [newPost, setNewPost] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const { data: posts = [], isLoading: postsLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const { data: chatMessages = [], isLoading: chatLoading } = useQuery({
    queryKey: ["chat-messages"],
    queryFn: fetchChatMessages,
  });

  const publishMutation = useMutation({
    mutationFn: () => createPost({ content: newPost, files: selectedFiles }),
    onSuccess: async () => {
      setNewPost("");
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
      await queryClient.invalidateQueries({ queryKey: ["my-profile"] });
    },
  });

  const chatMutation = useMutation({
    mutationFn: () => sendChatMessage(chatInput),
    onSuccess: async () => {
      setChatInput("");
      await queryClient.invalidateQueries({ queryKey: ["chat-messages"] });
    },
  });

  const lastMessages = useMemo(() => chatMessages.slice(-50), [chatMessages]);

  const handlePublish = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!newPost.trim() && selectedFiles.length === 0) {
      return;
    }

    publishMutation.mutate();
  };

  const handleSendMessage = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!chatInput.trim()) {
      return;
    }

    chatMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 py-8">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h1 className="text-3xl font-heading font-bold text-foreground">Fiarahamonina</h1>

              <div className="glass-card rounded-xl p-5">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder={
                    isAuthenticated
                      ? "Zarao ny hevitrao, andininy, na vavaka..."
                      : "Midira aloha vao afaka mamoaka..."
                  }
                  disabled={!isAuthenticated}
                  className="w-full bg-transparent resize-none outline-none text-foreground placeholder:text-muted-foreground text-sm min-h-[80px] disabled:opacity-60"
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  multiple
                  onChange={(e) => setSelectedFiles(Array.from(e.target.files ?? []))}
                />

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={!isAuthenticated}
                    >
                      <Image className="w-4 h-4" />
                      Rakitra
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground" disabled>
                      <Smile className="w-4 h-4" />
                      Emoji
                    </Button>
                  </div>
                  <Button
                    variant="gold"
                    size="sm"
                    onClick={handlePublish}
                    disabled={publishMutation.isPending || (!newPost.trim() && selectedFiles.length === 0)}
                  >
                    {publishMutation.isPending ? "Eo am-pamoahana..." : "Avoahy"}
                  </Button>
                </div>

                {selectedFiles.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-3">
                    {selectedFiles.length} rakitra voafantina.
                  </p>
                )}

                {publishMutation.isError && (
                  <p className="text-xs text-red-600 mt-2">
                    {publishMutation.error instanceof Error
                      ? publishMutation.error.message
                      : "Nisy olana tamin'ny famoahana."}
                  </p>
                )}
              </div>

              {postsLoading ? (
                <p className="text-sm text-muted-foreground">Eo am-pampidirana ny lahatsoratra...</p>
              ) : (
                posts.map((post) => (
                  <article key={post.id} className="glass-card rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-gold-light flex items-center justify-center font-bold text-secondary-foreground overflow-hidden">
                        {post.author.avatar ? (
                          <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                        ) : (
                          post.author.name[0]
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">{post.author.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {post.author.entity} · {new Date(post.createdAt).toLocaleDateString("mg-MG")}
                        </p>
                      </div>
                    </div>
                    {post.content && <p className="text-foreground leading-relaxed mb-4">{post.content}</p>}

                    {post.media.length > 0 && (
                      <div className="space-y-3 mb-4">
                        {post.media.map((media) => (
                          <div key={media.id} className="rounded-lg border border-border p-3 bg-muted/30">
                            {media.type === "photo" && (
                              <img src={media.url} alt={media.name || "media"} className="w-full rounded-md max-h-96 object-cover" />
                            )}
                            {media.type === "video" && (
                              <video src={media.url} controls className="w-full rounded-md max-h-96" />
                            )}
                            {media.type === "document" && (
                              <a
                                href={media.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm text-secondary hover:underline"
                              >
                                <FileText className="w-4 h-4" />
                                {media.name || "Taratasy"}
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-6 pt-3 border-t border-border">
                      <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-red-500 transition-colors">
                        <Heart className="w-4 h-4" /> {post.likes}
                      </button>
                      <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary transition-colors">
                        <MessageCircle className="w-4 h-4" /> {post.comments}
                      </button>
                      <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary transition-colors">
                        <Share2 className="w-4 h-4" /> Zarao
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>

            <div className="hidden lg:block">
              <div className="glass-card rounded-xl overflow-hidden sticky top-24">
                <div className="bg-primary p-4 flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-primary-foreground" />
                  <span className="font-medium text-primary-foreground text-sm">Resaka ankapobeny</span>
                </div>
                <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
                  {chatLoading ? (
                    <p className="text-xs text-muted-foreground">Eo am-pampidirana...</p>
                  ) : (
                    lastMessages.map((msg) => (
                      <div key={msg.id} className="flex items-start gap-2">
                        <div className="w-7 h-7 rounded-full bg-gold-light flex items-center justify-center text-xs font-bold text-secondary-foreground flex-shrink-0">
                          {msg.author[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-foreground">{msg.author}</span>
                            <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                          </div>
                          <p className="text-xs text-foreground/80">{msg.message}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="border-t border-border p-3 flex gap-2">
                  <input
                    placeholder={isAuthenticated ? "Hafatra..." : "Mila miditra"}
                    className="flex-1 bg-muted rounded-lg px-3 py-2 text-xs"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    disabled={!isAuthenticated || chatMutation.isPending}
                  />
                  <Button
                    variant="gold"
                    size="icon"
                    className="h-8 w-8"
                    onClick={handleSendMessage}
                    disabled={!isAuthenticated || chatMutation.isPending || !chatInput.trim()}
                  >
                    <Send className="w-3 h-3" />
                  </Button>
                </div>
                {chatMutation.isError && (
                  <p className="px-3 pb-3 text-xs text-red-600">
                    {chatMutation.error instanceof Error
                      ? chatMutation.error.message
                      : "Nisy olana tamin'ny fandefasana hafatra."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Feed;
