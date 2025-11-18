import { NextResponse } from 'next/server';
// import { openai } from '@/lib/openai';

export async function POST(request: Request) {
  const { prompt } = await request.json();

  if (!prompt) {
    return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
  }

  try {
    // const response = await openai.chat.completions.create({
    //   model: 'gpt-4o',
    //   messages: [{ role: 'user', content: prompt }],
    // });
    // const customText = response.choices[0].message.content;

    const simulatedResponse = `This is a simulated AI response based on your prompt: "${prompt}"`;

    return NextResponse.json({ customText: simulatedResponse });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}
