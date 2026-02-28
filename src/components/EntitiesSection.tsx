import { MapPin, Phone, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { fetchEntities } from "@/lib/api";

const EntitiesSection = () => {
  const { data: entities = [], isLoading, isError, error } = useQuery({
    queryKey: ["entities"],
    queryFn: fetchEntities,
  });

  return (
    <section className="py-16 bg-background">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Ireo sampana</h2>
        <p className="text-muted-foreground mb-10">Jereo ireo sampana manerana ny fikambanana</p>

        {isLoading ? (
          <p className="text-sm text-muted-foreground">Eo am-pampidirana ny sampana...</p>
        ) : isError ? (
          <p className="text-sm text-red-600">
            Tsy voaray ny sampana: {error instanceof Error ? error.message : "Hadisoana tsy fantatra"}
          </p>
        ) : entities.length === 0 ? (
          <p className="text-sm text-muted-foreground">Tsy misy sampana azo aseho.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {entities.slice(0, 6).map((entity, i) => (
              <div
                key={entity.id}
                className="glass-card rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 80}ms` }}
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
    </section>
  );
};

export default EntitiesSection;
