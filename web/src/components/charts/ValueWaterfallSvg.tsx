import type { WaterfallStage } from "../../data/valueOpportunities";

interface ValueWaterfallSvgProps {
  stages: WaterfallStage[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const TONE_FILL: Record<WaterfallStage["tone"], string> = {
  muted: "#cbd5e1",
  main: "#5294ff",
  green: "#05e17a",
  yellow: "#facc00",
};

function formatCr(value: number): string {
  return value.toLocaleString("vi-VN");
}

export function ValueWaterfallSvg({
  stages,
  selectedId,
  onSelect,
}: ValueWaterfallSvgProps) {
  const maxVal = 120000;
  const chartW = 780;
  const chartH = 310;
  const padL = 72;
  const padR = 24;
  const padT = 36;
  const padB = 58;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const colW = plotW / stages.length;
  const barW = Math.min(86, colW * 0.56);

  const yPos = (val: number) => padT + plotH - (val / maxVal) * plotH;
  const yTicks = [0, 30000, 60000, 90000, 120000];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${chartW} ${chartH}`}
        role="img"
        aria-label="Biểu đồ thác nước tăng trưởng giá trị từ 0 đến 115.000 credit mỗi tháng"
        className="h-auto min-w-[640px] w-full"
      >
        {yTicks.map((tick) => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={chartW - padR}
                y2={y}
                stroke={tick === 0 ? "#000000" : "rgba(0,0,0,0.16)"}
                strokeWidth={tick === 0 ? 2 : 1}
                strokeDasharray={tick === 0 ? undefined : "4 4"}
              />
              <text
                x={padL - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="700"
                fill="#0f172a"
              >
                {tick === 0 ? "0" : `${tick / 1000}k`}
              </text>
            </g>
          );
        })}

        {stages.map((stage, idx) => {
          const prevCum = idx === 0 ? 0 : stages[idx - 1].cumulativeCredits;
          const x = padL + idx * colW + (colW - barW) / 2;
          const topVal = stage.cumulativeCredits;
          const botVal = idx === 0 ? 0 : prevCum;
          const yTop = yPos(topVal);
          const yBot = yPos(botVal);
          const rawHeight = Math.max(idx === 0 ? 8 : 14, yBot - yTop);
          const rectY = idx === 0 ? yPos(0) - 8 : yTop;
          const isSelected = stage.id === selectedId;
          const nextX = padL + (idx + 1) * colW + (colW - barW) / 2;

          return (
            <g key={stage.id}>
              {idx < stages.length - 1 ? (
                <line
                  x1={x + barW}
                  y1={yTop}
                  x2={nextX}
                  y2={yTop}
                  stroke="#000000"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              ) : null}

              <g
                role="button"
                tabIndex={0}
                aria-label={`Chọn giai đoạn ${stage.label}: ${formatCr(stage.cumulativeCredits)} cr mỗi tháng`}
                className="cursor-pointer"
                onClick={() => onSelect(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(stage.id);
                  }
                }}
              >
                {isSelected ? (
                  <rect
                    x={x - 5}
                    y={rectY - 5}
                    width={barW + 10}
                    height={rawHeight + 10}
                    rx="5"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                ) : null}
                <rect
                  x={x + 4}
                  y={rectY + 4}
                  width={barW}
                  height={rawHeight}
                  rx="3"
                  fill="#000000"
                />
                <rect
                  x={x}
                  y={rectY}
                  width={barW}
                  height={rawHeight}
                  rx="3"
                  fill={TONE_FILL[stage.tone]}
                  stroke="#000000"
                  strokeWidth={isSelected ? 3 : 2}
                />
              </g>

              <text
                x={x + barW / 2}
                y={rectY - 10}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#000000"
              >
                {idx === 0 ? "0 cr" : `+${formatCr(stage.deltaCredits)}`}
              </text>

              <text
                x={x + barW / 2}
                y={yPos(0) + 20}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#000000"
              >
                {stage.shortLabel}
              </text>
              <text
                x={x + barW / 2}
                y={yPos(0) + 37}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#334155"
              >
                {`${formatCr(stage.cumulativeCredits)} cr`}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap gap-2">
        {stages.map((stage) => {
          const active = stage.id === selectedId;
          return (
            <button
              key={stage.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(stage.id)}
              className={`neo-btn px-3 py-1.5 text-xs ${
                active ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              <span>{stage.timeline}:</span>
              <span>{formatCr(stage.cumulativeCredits)} cr/tháng</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
