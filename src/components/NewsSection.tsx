import { useState } from "react";
import { Calendar, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { fetchNews, type NewsItem } from "@/lib/api";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const NewsSection = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const { data: newsItems = [], isLoading, isError, error } = useQuery({
    queryKey: ["news"],
    queryFn: fetchNews,
  });

  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-heading font-bold text-foreground">Vaovao</h2>
            <p className="text-muted-foreground mt-1">Ireo vaovao farany avy amin'ny foibe nasionaly</p>
          </div>
        </div>

        {isLoading ? (
          <p className="text-sm text-muted-foreground">Eo am-pampidirana ny vaovao...</p>
        ) : isError ? (
          <p className="text-sm text-red-600">
            Tsy voaray ny vaovao: {error instanceof Error ? error.message : "Hadisoana tsy fantatra"}
          </p>
        ) : newsItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">Tsy misy vaovao azo aseho.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {newsItems.map((news, i) => (
              <article
                key={news.id}
                className="glass-card rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedNews(news)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedNews(news);
                  }
                }}
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  {new Date(news.date).toLocaleDateString("mg-MG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors">
                  {news.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{news.summary}</p>
                <div className="mt-4 flex items-center gap-1 text-secondary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Vakio misimisy kokoa <ArrowRight className="w-4 h-4" />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(selectedNews)}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSelectedNews(null);
          }
        }}
      >
        <DialogContent className="max-w-xl">
          {selectedNews && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedNews.title}</DialogTitle>
                <DialogDescription>
                  {new Date(selectedNews.date).toLocaleDateString("mg-MG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </DialogDescription>
              </DialogHeader>

              {selectedNews.image && (
                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  className="w-full rounded-lg max-h-72 object-cover"
                />
              )}

              <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                {selectedNews.content || selectedNews.summary}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default NewsSection;
