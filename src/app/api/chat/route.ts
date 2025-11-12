import { createOpenAI } from '@ai-sdk/openai';
import { streamText, convertToCoreMessages } from 'ai';
import { env } from '../../config/env';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    // Verificar si la clave API está configurada
    if (!env.OPENAI_API_KEY) {
      return new Response('OpenAI API key not configured', { status: 500 });
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid messages format', { status: 400 });
    }

    // Convertir los mensajes UI a mensajes del modelo
    const coreMessages = convertToCoreMessages(messages);

    const openai = createOpenAI({
      apiKey: env.OPENAI_API_KEY,
    });

    const result = streamText({
      model: openai('gpt-4o'),
      messages: coreMessages,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response('Internal server error', { status: 500 });
  }
}