import type { Difficulty } from "@/lib/types";
import Button from "@/components/common/Button";

export interface DifficultyOption {
  value: Difficulty;
  label: string;
  helper: string;
}

export default function DifficultySelector({
  options,
  value,
  onChange,
}: {
  options: DifficultyOption[];
  value: Difficulty;
  onChange: (d: Difficulty) => void;
}) {
  return (
    <div role="radiogroup" aria-label="난이도 선택" className="mb-6">
      <p className="mb-3 text-lg font-bold text-ink-900">난이도를 선택하세요</p>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => {
          const selected = opt.value === value;
          return (
            <Button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              variant={selected ? "primary" : "secondary"}
              onClick={() => onChange(opt.value)}
              className="flex-col !items-start !justify-center px-5 py-2 text-left leading-tight"
            >
              <span className="block text-base font-bold">{opt.label}</span>
              <span className="block text-sm font-normal opacity-80">{opt.helper}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
