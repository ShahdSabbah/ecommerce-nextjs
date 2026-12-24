import CheckoutForm from "@/components/CheckoutForm";

export const metadata = {
  title: "إتمام الطلب",
};

export default function CheckoutPage() {
  return (
    <section className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900">إتمام الطلب</h1>
        <p className="mt-1 text-zinc-600">أدخل بيانات التوصيل لتأكيد طلبك عبر Laravel API</p>
      </div>
      <CheckoutForm />
    </section>
  );
}
