import { DateInputPanel } from '../DateInputPanel';
import { useState } from 'react';

export default function DateInputPanelExample() {
  const [date, setDate] = useState(new Date(100, 5, 15));
  
  return (
    <div className="p-8 max-w-md">
      <DateInputPanel selectedDate={date} onDateChange={setDate} />
    </div>
  );
}
