/** Nạp trực tiếp báo cáo, hợp đồng và workflow Day 7 kèm hàm định dạng số vi-VN. */

import rawContract from "../../data/day7/day7_discovery_contract.json";
import rawReport from "../../data/day7/day7_discovery_report.json";
import rawWorkflow from "../../assets/day7/vinmotion-day7-discovery-workflow.json";
import type { Day7Contract, Day7Report, WorkflowDoc } from "./types";

export const DAY7_REPORT = rawReport as unknown as Day7Report;
export const DAY7_CONTRACT = rawContract as unknown as Day7Contract;
export const DAY7_WORKFLOW = rawWorkflow as unknown as WorkflowDoc;

/** Ghép đường dẫn tài sản tĩnh tương thích base tương đối "./". */
export function assetUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}

/** Định dạng số nguyên theo chuẩn vi-VN (dấu chấm ngăn cách hàng nghìn). */
export function formatVnInt(value: number): string {
  return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(value);
}

/** Định dạng số thập phân theo chuẩn vi-VN (dấu phẩy thập phân). */
export function formatVnDecimal(value: number, digits = 2): string {
  return new Intl.NumberFormat("vi-VN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** Nhãn tiếng Việt cho nguồn liên thông hợp đồng ở chân trang. */
export function sourceModeLabel(mode: string): string {
  return mode === "LIVE_DAY1_TO_DAY6_CONTRACTS"
    ? "Hợp đồng liên thông Day 1 đến Day 6"
    : "Bản chụp chuẩn đồng nhất";
}
