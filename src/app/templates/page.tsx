import TemplateCard from '@/components/TemplateCard';

export default function TemplatesPage() {
  const mockTemplates = [
    { name: 'عقد إيجار', description: 'عقد إيجار شقة سكنية', price: 150, slug: 'rental-contract' },
    { name: 'سيرة ذاتية', description: 'نموذج سيرة ذاتية احترافي', price: 75, slug: 'cv-template' },
    { name: 'نموذج Excel', description: 'نموذج ميزانية شركة', price: 250, slug: 'excel-budget' },
    { name: 'خطاب تغطية', description: 'خطاب تغطية لوظيفة', price: 50, slug: 'cover-letter' },
    { name: 'عرض تقديمي', description: 'نموذج عرض تقديمي احترافي', price: 200, slug: 'presentation-template' },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">جميع النماذج</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockTemplates.map((template) => (
          <TemplateCard key={template.slug} template={template} />
        ))}
      </div>
    </div>
  );
}
