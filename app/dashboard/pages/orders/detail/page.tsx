import { DEFAULT_ORDER_DETAIL } from "@/data/ecommerce-pages";
import { OrderDetailView } from "@/components/dashboard/ecommerce/order-detail-view";

export default function OrderDetailPage() {
  return <OrderDetailView order={DEFAULT_ORDER_DETAIL} />;
}
