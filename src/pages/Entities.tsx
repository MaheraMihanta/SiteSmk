import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Users, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { fetchEntities } from "@/lib/api";

const Entities = () => {
  const [search, setSearch] = useState("");

  const { data: entities = [], isLoading } = useQuery({
    queryKey: ["entities"],
    queryFn: fetchEntities,
  });

  const filtered = useMemo(
    () =>
      entities.filter(
        (entity) =>
          entity.name.toLowerCase().includes(search.toLowerCase()) ||
          entity.city.toLowerCase().includes(search.toLowerCase()),
      ),
    [entities, search],
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 py-10">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Ireo sampana rehetra</h1>
            <p className="text-muted-foreground">Mitadiava sy mifandraisa amin'ny sampana akaiky anao</p>
          </div>

          <div className="relative max-w-md mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Karohy amin'ny anarana na tanana..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {isLoading ? (
            <p className="text-sm text-muted-foreground">Eo am-pampidirana ny sampana...</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((entity) => (
                <div
                  key={entity.id}
                  className="glass-card rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-heading font-semibold text-lg text-foreground">{entity.name}</h3>
                    <span className="inline-flex items-center gap-1 text-xs bg-gold-light text-secondary-foreground px-2 py-1 rounded-full font-medium">
                      <Users className="w-3 h-3" />
                      {entity.members}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-secondary" />
                      {entity.city}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4 text-secondary" />
                      {entity.contact || "Tsy misy"}
                    </div>
                    <div className="text-muted-foreground">
                      <span className="font-medium text-foreground">Mpitarika:</span> {entity.leader || "-"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Entities;
