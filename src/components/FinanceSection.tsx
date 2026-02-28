import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { fetchFinanceSummary } from "@/lib/api";

const formatAmount = (amount: number) => new Intl.NumberFormat("mg-MG").format(amount);

const FinanceSection = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["finance-summary"],
    queryFn: fetchFinanceSummary,
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Toe-bola</h2>
          <p className="text-muted-foreground">Eo am-pampidirana ny angona ara-bola...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Toe-bola</h2>
          <p className="text-red-600">
            Tsy voaray ny angona: {error instanceof Error ? error.message : "Hadisoana tsy fantatra"}
          </p>
        </div>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Toe-bola</h2>
          <p className="text-muted-foreground">Tsy misy angona ara-bola azo aseho.</p>
        </div>
      </section>
    );
  }

  const { totalCollected, totalSpent, balance, currency, recentTransactions } = data;

  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Toe-bola</h2>
        <p className="text-muted-foreground mb-10">Topimaso ara-bola avy amin'ny foibe nasionaly</p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-sm text-muted-foreground">Fitambarana niditra</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {formatAmount(totalCollected)} <span className="text-sm text-muted-foreground">{currency}</span>
            </p>
          </div>
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-red-500" />
              </div>
              <span className="text-sm text-muted-foreground">Fitambarana nivoaka</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {formatAmount(totalSpent)} <span className="text-sm text-muted-foreground">{currency}</span>
            </p>
          </div>
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gold-light flex items-center justify-center">
                <Wallet className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-sm text-muted-foreground">Sisa</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {formatAmount(balance)} <span className="text-sm text-muted-foreground">{currency}</span>
            </p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <h3 className="font-heading font-semibold text-foreground mb-4">Varotra farany</h3>
          <div className="space-y-3">
            {recentTransactions.map((t, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-sm text-foreground">{t.label}</span>
                <span className={`text-sm font-semibold ${t.type === "income" ? "text-emerald-600" : "text-red-500"}`}>
                  {t.type === "income" ? "+" : ""}
                  {formatAmount(t.amount)} {currency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinanceSection;
