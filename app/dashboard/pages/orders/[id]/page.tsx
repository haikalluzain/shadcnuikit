import { format, parseISO } from "date-fns";
import { DEFAULT_ORDER_DETAIL, ORDERS_DATA } from "@/data/ecommerce-pages";
import { OrderDetailView } from "@/components/dashboard/ecommerce/order-detail-view";

export default async function DynamicOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);
  const found = ORDERS_DATA.find((o) => o.id === numericId);

  if (!found) {
    return <OrderDetailView order={DEFAULT_ORDER_DETAIL} />;
  }

  return (
    <OrderDetailView
      order={{
        ...DEFAULT_ORDER_DETAIL,
        id: found.id,
        status: found.status,
        placedOn: format(parseISO(found.date), "MMM d, yyyy"),
        items: [
          {
            id: found.id,
            name: found.product_name,
            sku: `ORD-${found.id}`,
            image: found.image,
            quantity: 1,
            price: found.price,
          },
        ],
        customer: {
          ...DEFAULT_ORDER_DETAIL.customer,
          name: found.customer.name,
          email: found.customer.email,
        },
      }}
    />
  );
}
