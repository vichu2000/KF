import React from 'react';
import Input from './Input';
import { cn } from '../../utils/cn';

const LAYERS = [
  { id: 'descriptive', label: 'Descriptive' },
  { id: 'diagnostic', label: 'Diagnostic' },
  { id: 'predictive', label: 'Predictive' },
  { id: 'prescriptive', label: 'Prescriptive' },
  { id: 'cognitive', label: 'Cognitive (AI)' }
];

const PRIORITY = ['cognitive','prescriptive','predictive','diagnostic','descriptive'];

const LayerBar = ({ selected = ['descriptive'], onChange }) => {
  const toggle = (id) => {
    let next;
    if (selected?.includes(id)) {
      next = selected?.filter((l) => l !== id);
    } else {
      next = [...selected, id];
    }
    // Enforce stable priority order when rendering/consuming
    const ordered = [...next].sort((a,b) => PRIORITY.indexOf(a) - PRIORITY.indexOf(b));
    onChange?.(ordered);
  };

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-2">
        {LAYERS.map((layer) => {
          const active = selected?.includes(layer.id);
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => toggle(layer.id)}
              className={cn(
                'inline-flex items-center gap-2 px-3 py-2 rounded-full border text-sm whitespace-nowrap transition-colors',
                active ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-card border-border text-card-foreground hover:bg-muted'
              )}
              role="checkbox"
              aria-checked={active}
              aria-label={`Toggle ${layer.label} layer`}
            >
              <Input type="checkbox" checked={active} onChange={() => toggle(layer.id)} className="h-3.5 w-3.5" />
              <span className="font-medium">{layer.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LayerBar;
