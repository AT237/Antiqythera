import { useState } from "react";
import { DateInputPanel } from "@/components/DateInputPanel";
import { FrontDial } from "@/components/FrontDial";
import { BackDial } from "@/components/BackDial";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card } from "@/components/ui/card";
import { calculateAstronomicalPositions } from "@/lib/astronomy";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date(100, 5, 15));
  const positions = calculateAstronomicalPositions(selectedDate);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Antikythera Mechanisme
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Visualisatie van de Oude Griekse Astronomische Computer
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-1">
            <DateInputPanel
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <FrontDial positions={positions} />
            </Card>

            <Card className="p-6">
              <BackDial positions={positions} />
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t mt-12 p-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>
            Het Antikythera mechanisme werd ontdekt in 1901 in een scheepswrak voor de kust van Griekenland.
          </p>
          <p className="mt-2">
            Dit apparaat, gemaakt rond 100 v.Chr., wordt beschouwd als 's werelds eerste analoge computer.
          </p>
        </div>
      </footer>
    </div>
  );
}
