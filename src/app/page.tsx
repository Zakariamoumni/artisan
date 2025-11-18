import TemplateCard from '@/components/TemplateCard';
import ThreeDPreview from '@/components/ThreeDPreview';

export default function Home() {
  const mockTemplates = [
    { name: 'عقد إيجار', description: 'عقد إيجار شقة سكنية', price: 150, slug: 'rental-contract' },
    { name: 'سيرة ذاتية', description: 'نموذج سيرة ذاتية احترافي', price: 75, slug: 'cv-template' },
    { name: 'نموذج Excel', description: 'نموذج ميزانية شركة', price: 250, slug: 'excel-budget' },
  ];

  return (
    <div>
      <section className="text-center my-12">
        <h1 className="text-5xl font-bold">اكتشف نماذج جاهزة إبداعية لـ 2025</h1>
        <p className="text-xl text-gray-400 mt-4">
          منصتك الأولى للنماذج الجاهزة مع التخصيص بالذكاء الاصطناعي والمعاينات ثلاثية الأبعاد.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockTemplates.map((template) => (
          <TemplateCard key={template.slug} template={template} />
        ))}
      </section>

      <section className="my-16">
        <h2 className="text-4xl font-bold text-center mb-8">معاينة ثلاثية الأبعاد</h2>
        <ThreeDPreview />
      </section>
    </div>
  );
}
