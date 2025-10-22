import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

interface DateInputPanelProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export function DateInputPanel({ selectedDate, onDateChange }: DateInputPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="font-serif text-2xl">Datum Selectie</CardTitle>
        <CardDescription>
          Kies een datum om de stand van het Antikythera mechanisme te berekenen
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Geselecteerde Datum</label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-mono"
                data-testid="button-date-picker"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(selectedDate, "dd MMMM yyyy")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  if (date) {
                    onDateChange(date);
                    setOpen(false);
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="rounded-md border p-4 space-y-2">
          <h3 className="font-serif font-semibold text-sm">Historische Context</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Het Antikythera mechanisme werd gebruikt tussen 200 v.Chr. en 400 n.Chr. 
            De berekeningen zijn het meest nauwkeurig binnen deze periode.
          </p>
        </div>

        <div className="rounded-md border p-4 space-y-2">
          <h3 className="font-serif font-semibold text-sm">Over het Mechanisme</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Dit 2000 jaar oude astronomische apparaat voorspelde zon- en maanstanden, 
            eclipsen, en Olympische Spelen met verbazingwekkende precisie.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
