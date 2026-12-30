/** Tab 4: Sơ đồ SVG 9 node/8 cạnh tương tác, soi chi tiết nút và hợp đồng bàn giao sang Day 8. */

import { useState } from "react";
import { Download } from "lucide-react";
import { Button, Card, Chip } from "@heroui/react";
import { DAY7_CONTRACT, DAY7_WORKFLOW, assetUrl, formatVnInt } from "@/data";

const NODE_W = 220;
const NODE_H = 74;

const TYPE_LABELS: Record<string, string> = {
  ask: "Hỏi đầu vào",
  text: "Node Viết",
  if: "Cổng điều kiện",
  agent: "Node Agent",
};

export function WorkflowHandoffTab() {
  const { nodes, edges } = DAY7_WORKFLOW.workflow.graph;
  const [selectedId, setSelectedId] = useState(nodes[1]?.id ?? nodes[0].id);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const selected = nodeMap.get(selectedId) ?? nodes[0];
  const promptText =
    typeof selected.config?.prompt === "string" ? selected.config.prompt : null;

  const maxX = Math.max(...nodes.map((n) => n.position.x)) + NODE_W + 60;
  const maxY = Math.max(...nodes.map((n) => n.position.y)) + NODE_H + 60;

  return (
    <div className="space-y-6">
      <Card>
        <Card.Header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Card.Title className="text-lg font-semibold">
              {DAY7_WORKFLOW.workflow.name}
            </Card.Title>
            <Card.Description>{DAY7_WORKFLOW.workflow.description}</Card.Description>
          </div>
          <a
            href={assetUrl("assets/day7/vinmotion-day7-discovery-workflow.json")}
            download="vinmotion-day7-discovery-workflow.json"
            className="shrink-0"
          >
            <Button variant="primary" size="sm">
              <Download className="size-3.5" />
              <span>Tải Workflow JSON</span>
            </Button>
          </a>
        </Card.Header>

        <Card.Content>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="min-w-0 overflow-x-auto rounded-xl border border-black/10 bg-black/[0.02] p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <svg
                viewBox={`0 0 ${maxX} ${maxY}`}
                className="min-w-[820px] w-full"
                role="img"
                aria-label="Sơ đồ 9 bước khám phá VinMotion"
              >
                <defs>
                  <marker
                    id="d7-arrow"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                  </marker>
                </defs>

                {edges.map((edge) => {
                  const src = nodeMap.get(edge.source);
                  const dst = nodeMap.get(edge.target);
                  if (!src || !dst) return null;
                  const verticalDown = src.position.x === dst.position.x && dst.position.y > src.position.y;
                  const x1 = verticalDown ? src.position.x + NODE_W / 2 : src.position.x + NODE_W;
                  const y1 = verticalDown ? src.position.y + NODE_H : src.position.y + NODE_H / 2;
                  const x2 = verticalDown ? dst.position.x + NODE_W / 2 : dst.position.x;
                  const y2 = verticalDown ? dst.position.y : dst.position.y + NODE_H / 2;
                  const stroke =
                    edge.port === "then"
                      ? "#059669"
                      : edge.port === "else"
                        ? "#e11d48"
                        : "currentColor";
                  return (
                    <g key={edge.id} style={{ color: stroke }}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={stroke}
                        strokeWidth={edge.port ? 2.2 : 1.6}
                        strokeDasharray={edge.port === "else" ? "6 4" : undefined}
                        markerEnd="url(#d7-arrow)"
                      />
                    </g>
                  );
                })}

                {nodes.map((node) => {
                  const active = node.id === selectedId;
                  const stroke = active
                    ? "#006fee"
                    : node.type === "if"
                      ? "#d97706"
                      : node.type === "agent"
                        ? "#059669"
                        : "currentColor";
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.position.x}, ${node.position.y})`}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={node.label}
                      className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#006fee]"
                    >
                      <rect
                        width={NODE_W}
                        height={NODE_H}
                        rx={12}
                        fill="var(--surface, #ffffff)"
                        fillOpacity={active ? 1 : 0.92}
                        stroke={stroke}
                        strokeWidth={active ? 2.8 : 1.4}
                      />
                      <text
                        x={14}
                        y={24}
                        fontSize={10.5}
                        fontWeight={600}
                        fill={active ? "#006fee" : "currentColor"}
                        opacity={active ? 1 : 0.65}
                      >
                        {TYPE_LABELS[node.type] ?? node.type}
                      </text>
                      <foreignObject x={14} y={30} width={NODE_W - 28} height={38}>
                        <div className="line-clamp-2 text-[11.5px] font-semibold leading-tight text-current">
                          {node.label}
                        </div>
                      </foreignObject>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="min-w-0 space-y-3 rounded-xl border border-black/10 p-4 text-xs dark:border-white/10">
              <div className="space-y-1">
                <Chip size="sm" variant="soft" color="accent">
                  {TYPE_LABELS[selected.type] ?? selected.type}
                </Chip>
                <h3 className="m-0 text-sm font-semibold">{selected.label}</h3>
                <code className="block break-words text-[11px] opacity-70">{selected.id}</code>
              </div>

              {promptText ? (
                <div className="space-y-1">
                  <div className="font-semibold opacity-80">Nội dung lệnh</div>
                  <pre className="m-0 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-black/5 p-2.5 text-[11px] leading-relaxed dark:bg-white/5">
                    {promptText}
                  </pre>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="font-semibold opacity-80">Cấu hình bước</div>
                  <pre className="m-0 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-black/5 p-2.5 text-[11px] leading-relaxed dark:bg-white/5">
                    {JSON.stringify(selected.config ?? {}, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </Card.Content>
      </Card>

      <Card>
        <Card.Header className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <Card.Title className="text-lg font-semibold">
              Hợp đồng bàn giao sang Day 8
            </Card.Title>
            <Card.Description>{DAY7_CONTRACT.schema}</Card.Description>
          </div>
          <a
            href={assetUrl("data/day7/day7_discovery_contract.json")}
            download="day7_discovery_contract.json"
          >
            <Button variant="secondary" size="sm">
              <Download className="size-3.5" />
              <span>Tải hợp đồng JSON</span>
            </Button>
          </a>
        </Card.Header>
        <Card.Content className="space-y-2 text-xs leading-relaxed">
          <p className="m-0">{DAY7_CONTRACT.downstream_handoff_day8}</p>
          <p className="num-tabular m-0 font-semibold opacity-85">
            Mục tiêu quy mô: từ {formatVnInt(DAY7_CONTRACT.monthly_credit_target.entry)} lên{" "}
            {formatVnInt(DAY7_CONTRACT.monthly_credit_target.scale_12m)} credit/tháng trong 12 tháng.
          </p>
        </Card.Content>
      </Card>
    </div>
  );
}
