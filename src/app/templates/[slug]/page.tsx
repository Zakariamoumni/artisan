'use client';

import { useState } from 'react';

export default function TemplateDetailPage({ params }: { params: { slug: string } }) {
  const [customText, setCustomText] = useState('');
  const [userInput, setUserInput] = useState('');

  const handleCustomize = async () => {
    // In a real application, this would call the OpenAI API
    // For now, we'll just simulate the response
    const simulatedResponse = `تم تخصيص العقد "${params.slug}" بناءً على طلبك: "${userInput}"`;
    setCustomText(simulatedResponse);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-4">تفاصيل النموذج: {params.slug}</h1>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <p className="text-lg">هنا تظهر تفاصيل النموذج ومعاينة للملف.</p>
      </div>

      <div className="my-8">
        <h2 className="text-3xl font-bold mb-4">التخصيص بالذكاء الاصطناعي</h2>
        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="p-2 rounded bg-gray-700 text-white"
            placeholder="أدخل طلب التخصيص هنا..."
          />
          <button
            onClick={handleCustomize}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            خصص الآن
          </button>
        </div>
        {customText && (
          <div className="mt-4 p-4 bg-gray-700 rounded">
            <h3 className="text-xl font-bold">النتيجة المخصصة:</h3>
            <p>{customText}</p>
          </div>
        )}
      </div>

      <div className="my-8">
        <h2 className="text-3xl font-bold mb-4">معاينة بالواقع المعزز (AR)</h2>
        <p className="text-gray-400">
          (هنا سيتم عرض زر لتفعيل كاميرا الواقع المعزز وعرض النموذج في بيئتك الحقيقية)
        </p>
      </div>
    </div>
  );
}
