import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function SliderElement() {
  const [value, setValue] = useState(50);

  return (
    <ElementBlock name="slider" title="Slider" output={`Value: ${value}`}>
      <input
        id="ui-slider"
        data-testid="ui-slider"
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
    </ElementBlock>
  );
}
