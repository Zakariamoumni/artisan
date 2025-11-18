export default function DashboardPage() {
  // In a real application, this page would be protected by authentication
  // and would fetch user-specific data.

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8">لوحة التحكم</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">مشترياتي</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder for purchased templates */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold">عقد إيجار</h3>
            <p className="text-gray-400">تاريخ الشراء: 2025-11-18</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">نظام النقاط والمكافآت</h2>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <p className="text-lg">نقاطك الحالية: 10 نقاط</p>
          <p className="text-gray-400">
            اجمع 100 نقطة لفتح نموذج "عقد مع كائن فضائي" الحصري!
          </p>
        </div>
      </section>
    </div>
  );
}
