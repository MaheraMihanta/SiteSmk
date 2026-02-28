import { useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Camera, MapPin, Edit3, Heart, MessageCircle } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { fetchMyProfile, updateMyProfile } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";

const Profile = () => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [displayNameDraft, setDisplayNameDraft] = useState("");
  const [bioDraft, setBioDraft] = useState("");
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["my-profile"],
    queryFn: fetchMyProfile,
    enabled: isAuthenticated,
    retry: false,
  });

  const updateMutation = useMutation({
    mutationFn: updateMyProfile,
    onSuccess: async (payload) => {
      queryClient.setQueryData(["my-profile"], payload);
      await queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });

  const handleOpenEdit = () => {
    if (!data) {
      return;
    }
    setDisplayNameDraft(data.profile.name || "");
    setBioDraft(data.profile.bio || "");
    setIsEditOpen(true);
  };

  const handleSaveEdit = () => {
    updateMutation.mutate(
      { displayName: displayNameDraft, bio: bioDraft },
      {
        onSuccess: () => {
          setIsEditOpen(false);
        },
      },
    );
  };

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    updateMutation.mutate({ avatarFile: file });
    event.target.value = "";
  };

  const handleCoverChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    updateMutation.mutate({ coverFile: file });
    event.target.value = "";
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Mila miditra aloha</h1>
            <p className="text-muted-foreground mb-6">Midira vao afaka manokatra ny pejin'ny kaontinao.</p>
            <Link to="/login">
              <Button variant="hero">Hankany amin'ny fidirana</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Eo am-pampidirana ny mombamomba...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-red-600">Tsy voaray ny mombamomba anao.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const { profile, recentPosts } = data;
  const joinedDateLabel = Number.isNaN(Date.parse(profile.joinedDate))
    ? profile.joinedDate
    : new Date(profile.joinedDate).toLocaleDateString("mg-MG", {
        month: "long",
        year: "numeric",
      });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
      <input ref={coverInputRef} type="file" accept="image/*" className="hidden" onChange={handleCoverChange} />

      <main className="flex-1">
        <div className="h-48 md:h-64 bg-gradient-hero relative overflow-hidden">
          {profile.cover && <img src={profile.cover} alt="Sary fonony" className="absolute inset-0 w-full h-full object-cover" />}
          <button
            className="absolute bottom-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-2 text-xs font-medium text-foreground flex items-center gap-1.5 hover:bg-card transition-colors"
            onClick={() => coverInputRef.current?.click()}
            disabled={updateMutation.isPending}
          >
            <Camera className="w-4 h-4" />
            Ovay ny sary fonony
          </button>
        </div>

        <div className="container">
          <div className="relative -mt-16 mb-8">
            <div className="flex flex-col md:flex-row items-start gap-5">
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl bg-gold-light border-4 border-card flex items-center justify-center text-4xl font-heading font-bold text-secondary-foreground shadow-lg overflow-hidden">
                  {profile.avatar ? (
                    <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                  ) : (
                    profile.name[0]
                  )}
                </div>
                <button
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-md"
                  onClick={() => avatarInputRef.current?.click()}
                  disabled={updateMutation.isPending}
                >
                  <Camera className="w-4 h-4 text-primary" />
                </button>
              </div>
              <div className="mt-4 md:mt-16 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-2xl font-heading font-bold text-foreground">{profile.name}</h1>
                    <p className="text-muted-foreground text-sm mt-1">{profile.bio || "-"}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {profile.city || "-"}
                      </span>
                      <span>Mpikambana nanomboka {joinedDateLabel}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="hidden md:inline-flex" onClick={handleOpenEdit}>
                    <Edit3 className="w-4 h-4" />
                    Hanova ny mombamomba
                  </Button>
                </div>
                <div className="mt-3 md:hidden">
                  <Button variant="outline" size="sm" onClick={handleOpenEdit}>
                    <Edit3 className="w-4 h-4" />
                    Hanova ny mombamomba
                  </Button>
                </div>
                <div className="flex gap-6 mt-4 text-sm">
                  <span>
                    <strong className="text-foreground">{profile.postsCount}</strong>{" "}
                    <span className="text-muted-foreground">lahatsoratra</span>
                  </span>
                  <span>
                    <strong className="text-foreground">{profile.friends}</strong>{" "}
                    <span className="text-muted-foreground">mpikambana</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {updateMutation.isError && (
            <p className="text-sm text-red-600 mb-4">
              {updateMutation.error instanceof Error
                ? updateMutation.error.message
                : "Nisy olana tamin'ny fanavaozana ny mombamomba."}
            </p>
          )}

          <div className="max-w-2xl pb-16 space-y-6">
            <h2 className="font-heading font-semibold text-lg text-foreground">Lahatsoratra</h2>
            {recentPosts.map((post) => (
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
                    <p className="text-xs text-muted-foreground">{new Date(post.createdAt).toLocaleDateString("mg-MG")}</p>
                  </div>
                </div>
                {post.content && <p className="text-foreground leading-relaxed mb-4">{post.content}</p>}
                <div className="flex items-center gap-6 pt-3 border-t border-border">
                  <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary transition-colors">
                    <MessageCircle className="w-4 h-4" /> {post.comments}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hanova ny mombamomba</DialogTitle>
            <DialogDescription>
              Ovay eto ny anarana aseho sy ny famaritana fohy amin'ny kaontinao.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="display_name" className="text-sm font-medium text-foreground">
                Anarana aseho
              </label>
              <Input
                id="display_name"
                value={displayNameDraft}
                onChange={(event) => setDisplayNameDraft(event.target.value)}
                placeholder="Anarana aseho"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="bio" className="text-sm font-medium text-foreground">
                Famaritana fohy
              </label>
              <Textarea
                id="bio"
                value={bioDraft}
                onChange={(event) => setBioDraft(event.target.value)}
                placeholder="Soraty eto ny mombamomba anao"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)} disabled={updateMutation.isPending}>
              Akatona
            </Button>
            <Button variant="gold" onClick={handleSaveEdit} disabled={updateMutation.isPending || !displayNameDraft.trim()}>
              {updateMutation.isPending ? "Eo am-panavaozana..." : "Tehirizo"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Profile;
