
import { useState } from 'react';
import Panel from './Panel';

export default function Accordion() {
  // Nâng state lên Accordion
  const [activeIndex, setActiveIndex] = useState(0); // Mặc định mở panel 0

  return (
    <>
      <h2>Accordion (Lifted State)</h2>
      <Panel
        title="Panel 1"
        isActive={activeIndex === 0}
        onShow={() => setActiveIndex(0)}
      >
        Content of Panel 1.
      </Panel>
      <Panel
        title="Panel 2"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        Content of Panel 2.
      </Panel>
    </>
  );
}
