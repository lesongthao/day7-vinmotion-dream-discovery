import type { OpportunityItem } from "../../data/valueOpportunities";

interface OpportunityScatterSvgProps {
  items: OpportunityItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

function getWaveColor(wave: OpportunityItem["wave"]): string {
  if (wave === "Pilot 30 ngày") return "#5294ff";
  if (wave.startsWith("Sóng 2")) return "#05e17a";
  if (wave.startsWith("Sóng 3")) return "#facc00";
  return "#e2e8f0";
}

export function OpportunityScatterSvg({
  items,
  selectedId,
  onSelect,
}: OpportunityScatterSvgProps) {
  const width = 620;
  const height = 360;
  const padL = 62;
  const padR = 26;
  const padT = 28;
  const padB = 52;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const minX = 70;
  const maxX = 100;
  const minY = 65;
  const maxY = 106;

  const mapX = (val: number) => padL + ((val - minX) / (maxX - minX)) * plotW;
  const mapY = (val: number) => padT + plotH - ((val - minY) / (maxY - minY)) * plotH;

  const midX = mapX(85);
  const midY = mapY(85);

  return (
    <div className="space-y-3">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Biểu đồ ma trận 8 cơ hội theo Tác động và Tính khả thi"
          className="h-auto min-w-[520px] w-full"
        >
          <rect
            x={midX}
            y={padT}
            width={width - padR - midX}
            height={midY - padT}
            fill="rgba(5, 225, 122, 0.14)"
          />
          <rect
            x={padL}
            y={padT}
            width={plotW}
            height={plotH}
            fill="none"
            stroke="#000000"
            strokeWidth="2"
          />

          <line
            x1={midX}
            y1={padT}
            x2={midX}
            y2={padT + plotH}
            stroke="#000000"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <line
            x1={padL}
            y1={midY}
            x2={width - padR}
            y2={midY}
            stroke="#000000"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />

          <text
            x={width - padR - 8}
            y={padT + 18}
            textAnchor="end"
            fontSize="11"
            fontWeight="800"
            fill="#065f46"
          >
            Vùng ưu tiên cao (Chốt Pilot)
          </text>
          <text
            x={padL + 8}
            y={padT + 18}
            textAnchor="start"
            fontSize="11"
            fontWeight="700"
            fill="#475569"
          >
            Cơ hội chiến lược (Mở rộng)
          </text>

          {[70, 80, 90, 100].map((tick) => (
            <g key={`x-${tick}`}>
              <text
                x={mapX(tick)}
                y={padT + plotH + 18}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0f172a"
              >
                {tick}
              </text>
            </g>
          ))}
          {[70, 80, 90, 100].map((tick) => (
            <g key={`y-${tick}`}>
              <text
                x={padL - 10}
                y={mapY(tick) + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="700"
                fill="#0f172a"
              >
                {tick}
              </text>
            </g>
          ))}

          <text
            x={padL + plotW / 2}
            y={height - 10}
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#000000"
          >
            Tính khả thi triển khai trên Dream (Điểm 70 đến 100)
          </text>
          <text
            x={16}
            y={padT + plotH / 2}
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#000000"
            transform={`rotate(-90 16 ${padT + plotH / 2})`}
          >
            Tác động thương mại (Điểm)
          </text>

          {items.map((item) => {
            const cx = mapX(item.feasibility);
            const cy = mapY(item.impact);
            const radius = Math.max(12, Math.min(24, 9 + item.monthlyCredits / 2600));
            const active = item.id === selectedId;
            return (
              <g
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Chọn cơ hội ${item.code}: ${item.name}`}
                className="cursor-pointer"
                onClick={() => onSelect(item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(item.id);
                  }
                }}
              >
                {active ? (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius + 5}
                    fill="none"
                    stroke="#000000"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                ) : null}
                <circle cx={cx + 3} cy={cy + 3} r={radius} fill="#000000" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill={getWaveColor(item.wave)}
                  stroke="#000000"
                  strokeWidth={active ? 3 : 2}
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#000000"
                >
                  {item.code.replace("OPP-", "")}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(item.id)}
              className={`neo-btn justify-start px-2.5 py-2 text-left text-xs ${
                active ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              <span
                className="inline-block h-3 w-3 shrink-0 rounded-full border border-black"
                style={{ backgroundColor: getWaveColor(item.wave) }}
              />
              <span className="truncate font-bold">{item.code}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
