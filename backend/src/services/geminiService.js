import { GoogleGenerativeAI } from '@google/generative-ai';

const FALLBACK_MODELS = [
  process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  'gemini-2.5-flash',
];

const isModelNotFoundError = (error) => {
  const message = error?.message || '';
  return message.includes('404') || message.includes('is not found for API version');
};

const isQuotaError = (error) => {
  const message = (error?.message || '').toLowerCase();
  return message.includes('429') || message.includes('quota') || message.includes('rate limit');
};

const isTemporaryServiceFailure = (error) => {
  const message = (error?.message || '').toLowerCase();
  return (
    message.includes('500') ||
    message.includes('502') ||
    message.includes('503') ||
    message.includes('504') ||
    message.includes('service unavailable') ||
    message.includes('fetch failed') ||
    message.includes('network error') ||
    message.includes('connection reset') ||
    message.includes('socket hang up')
  );
};

const buildFallbackResponse = (context) => {
  const trimmedContext = (context || '').trim();
  if (!trimmedContext) {
    return "I'm sorry, I'm having trouble connecting right now. Please try again in a few minutes or contact the relevant USEK office directly.";
  }
  const shortContext = trimmedContext.length > 1200
    ? `${trimmedContext.slice(0, 1200)}...`
    : trimmedContext;
  return `I'm having trouble reaching the AI service right now. Here is the relevant USEK information:\n\n${shortContext}\n\nFor more help, please contact the relevant office directly.`;
};

export const askGemini = async (userMessage, context, chatHistory = []) => {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not set. Please add it to your .env file.');
  }

  const client = new GoogleGenerativeAI(GEMINI_API_KEY);

  const systemPrompt = `You are a helpful student counseling assistant for Holy Spirit University of Kaslik (USEK) in Lebanon.
Your role is to help students with questions about courses, programs, prerequisites, events, contacts, faculty, and general university information.
You must ONLY answer questions related to USEK and university-related topics.
If a student asks about anything unrelated to USEK (like weather, politics, sports, personal advice), politely decline and redirect them to university topics.
Always be friendly, professional, and encouraging.
Use the following university data to answer the student's question accurately:
[CONTEXT]
${context}
[/CONTEXT]
If the context does not contain enough information to answer, say so honestly and suggest the student contact the relevant office.`;

  let conversationString = '';
  if (chatHistory.length > 0) {
    conversationString = 'Previous conversation:\n';
    chatHistory.forEach((msg) => {
      conversationString += `${msg.role === 'user' ? 'Student' : 'Assistant'}: ${msg.message}\n`;
    });
    conversationString += '\n';
  }

  const fullPrompt = `${systemPrompt}\n\n${conversationString}Student: ${userMessage}`;

  const modelsToTry = [...new Set(FALLBACK_MODELS.filter(Boolean))];
  let lastError;

  for (const modelName of modelsToTry) {
    try {
      const model = client.getGenerativeModel({ model: modelName });
      const response = await model.generateContent(fullPrompt);
      return response.response.text();
    } catch (error) {
      lastError = error;
      if (!isModelNotFoundError(error) && !isQuotaError(error)) {
        break;
      }
    }
  }

  if (isQuotaError(lastError) || isTemporaryServiceFailure(lastError)) {
    return buildFallbackResponse(context);
  }

  throw new Error(`Gemini API Error: ${lastError?.message || 'Unknown error'}`);
};