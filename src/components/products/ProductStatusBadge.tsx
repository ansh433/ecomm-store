import type { ProductStatus } from "@/types/commerce";

type ProductStatusBadgeProps = {
  status: ProductStatus;
};

const labels: Record<ProductStatus, string> = {
  live: "AVAILABLE",
  "coming-soon": "COMING SOON",
  "sold-out": "SOLD OUT",
  closed: "DROP CLOSED"
};

export function ProductStatusBadge({ status }: ProductStatusBadgeProps) {
  return <span className={`status-badge status-badge--${status}`}>{labels[status]}</span>;
}
