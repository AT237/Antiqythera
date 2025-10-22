import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { CalendarIcon, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { format, addDays, addMonths, addYears } from "date-fns";

interface DateInputPanelProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export function DateInputPanel({ selectedDate, onDateChange }: DateInputPanelProps) {
  const [open, setOpen] = useState(false);
  const [dayOffset, setDayOffset] = useState(0);

  const handleDayChange = (value: number[]) => {
    const newOffset = value[0];
    setDayOffset(newOffset);
    const newDate = addDays(selectedDate, newOffset - dayOffset);
    onDateChange(newDate);
  };

  const adjustDate = (days: number) => {
    const newDate = addDays(selectedDate, days);
    onDateChange(newDate);
  };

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

        <div className="space-y-4">
          <label className="text-sm font-medium">Tijdwiel - Draai door de tijd</label>
          
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => adjustDate(-365)}
              data-testid="button-year-back"
              title="1 jaar terug"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => adjustDate(-30)}
              data-testid="button-month-back"
              title="1 maand terug"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1 px-2">
              <Slider
                value={[dayOffset]}
                onValueChange={handleDayChange}
                min={-730}
                max={730}
                step={1}
                className="w-full"
                data-testid="slider-day-adjust"
              />
            </div>
            <Button
              size="icon"
              variant="outline"
              onClick={() => adjustDate(30)}
              data-testid="button-month-forward"
              title="1 maand vooruit"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => adjustDate(365)}
              data-testid="button-year-forward"
              title="1 jaar vooruit"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setDayOffset(0);
                onDateChange(new Date(100, 5, 15));
              }}
              data-testid="button-reset-date"
              className="text-xs"
            >
              Reset naar standaard
            </Button>
          </div>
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
