import { FrontDial } from '../FrontDial';
import { calculateAstronomicalPositions } from '@/lib/astronomy';
import { Card } from '@/components/ui/card';

export default function FrontDialExample() {
  const positions = calculateAstronomicalPositions(new Date(100, 5, 15));
  
  return (
    <div className="p-8 max-w-2xl">
      <Card className="p-6">
        <FrontDial positions={positions} />
      </Card>
    </div>
  );
}
