import { BackDial } from '../BackDial';
import { calculateAstronomicalPositions } from '@/lib/astronomy';
import { Card } from '@/components/ui/card';

export default function BackDialExample() {
  const positions = calculateAstronomicalPositions(new Date(100, 5, 15));
  
  return (
    <div className="p-8 max-w-2xl">
      <Card className="p-6">
        <BackDial positions={positions} />
      </Card>
    </div>
  );
}
