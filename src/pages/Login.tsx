import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Church, LogIn, ArrowLeft } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { login } from "@/lib/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => login(email, password),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      navigate("/feed");
    },
    onError: (error: Error) => {
      setErrorMessage(error.message || "Tsy afaka niditra.");
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    mutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-8 text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Hiverina any amin'ny fandraisana
        </Link>

        <div className="glass-card rounded-2xl p-8 bg-card shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mx-auto mb-4">
              <Church className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Fidirana</h1>
            <p className="text-sm text-muted-foreground mt-1">Ny mpitantana no mamorona ny kaontinao</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Adiresy email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="anao@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                Teny miafina
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12"
              />
            </div>

            {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={mutation.isPending}>
              <LogIn className="w-4 h-4" />
              {mutation.isPending ? "Eo am-pidirana..." : "Hiditra"}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">Mifandraisa amin'ny mpitantana raha mila kaonty.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
