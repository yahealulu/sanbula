import { useOrderStore } from '@/app/store/orderStore';
import PersonManager from "@/components/PersonManager";
import PastryMenu from "@/components/PastryMenu";
import OrderSummary from "@/components/OrderSummary";
import FinalInvoice from "@/components/FinalInvoice";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Users, FileText } from "lucide-react";

const Index = () => {
  const view = useOrderStore((state) => state.view);
  const setView = useOrderStore((state) => state.setView);

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <span className="text-2xl">🌾</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  سنبلة
                </h1>
                <p className="text-sm text-muted-foreground">معجنات طازجة</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant={view === "order" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("order")}
              >
                <ShoppingCart className="ml-2 h-4 w-4" />
                الطلبات
              </Button>
              <Button
                variant={view === "summary" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("summary")}
              >
                <Users className="ml-2 h-4 w-4" />
                الملخص
              </Button>
              <Button
                variant={view === "invoice" ? "default" : "outline"}
                size="sm"
                onClick={() => setView("invoice")}
              >
                <FileText className="ml-2 h-4 w-4" />
                الفاتورة
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {view === "order" && (
          <div className="space-y-6">
            <PersonManager />
            <PastryMenu />
          </div>
        )}

        {view === "summary" && (
          <OrderSummary />
        )}

        {view === "invoice" && (
          <FinalInvoice />
        )}
      </main>
    </div>
  );
};

export default Index;
