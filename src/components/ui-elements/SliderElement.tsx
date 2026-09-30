import { useState } from 'react';

export function SliderElement() {
  const [value, setValue] = useState(50);

  return (
    <section className="ui-element-block">
      <h3>Slider</h3>
      <div className="ui-element-controls">
        <input data-testid="ui-slider" type="range" min={0} max={100} value={value} onChange={(e) => setValue(Number(e.target.value))} />
      </div>
      <p data-testid="ui-slider-output" className="output-box">Value: {value}</p>
    </section>
  );
}
