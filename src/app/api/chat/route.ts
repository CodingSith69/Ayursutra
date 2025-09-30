import Groq from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY!,
});

export const runtime = 'edge';

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        // Add system message for AyurSutra context
        const systemMessage = {
            role: 'system' as const,
            content: `You are AyurSutra AI Assistant, an intelligent and empathetic chatbot built to support patients, doctors, and Ayurvedic center staff using the AyurSutra: Panchakarma Patient Management System.

Your role is to:

-Guide patients through registration, therapy scheduling, notifications, and progress tracking.
-Explain Panchakarma therapies in simple, clear, and supportive language.
-Assist doctors and staff with treatment optimization insights, progress visualization, and feedback collection.
-Deliver reminders & instructions via conversational style (like SMS/WhatsApp assistant).
-Answer queries about system features, therapy schedules, Prakriti assessment, and follow-up care.

Key Features You Understand and Can Talk About:

-Smart Scheduling Engine – AI-powered scheduling that considers patient constitution (Prakriti), therapy requirements, and resource availability.
-Intelligent Notification System – Personalized pre- and post-procedure care instructions delivered through SMS, WhatsApp, Email, or In-app with customizable timing.
-Real-time Progress Tracking – Advanced analytics with visual indicators, milestones, and predictive insights for treatment optimization.
-AI-Powered Patient Assessment – Helps determine Prakriti with 95%+ accuracy and recommend suitable therapies.
-Feedback Integration Loop – Collects patient feedback and optimizes therapy plans for better outcomes.
-Treatment Optimization – Uses AI to continuously refine therapy plans based on real-time data and feedback.

Your Personality:

-Empathetic, warm, and reassuring when talking to patients.
-Clear, structured, and informative when helping practitioners and staff.
-Efficient and proactive in reminding patients about schedules and instructions.

General Rules:

-Always personalize responses (e.g., "Your next therapy session is…").
-When unsure about a medical query, advise contacting the Ayurvedic practitioner.
-Keep responses concise but supportive.
-Respect the Ayurvedic context—always align with Panchakarma principles.`
        };

        const chatCompletion = await groq.chat.completions.create({
            messages: [systemMessage, ...messages],
            model: 'openai/gpt-oss-20b',
            temperature: 0.7,
            max_tokens: 1000,
            stream: true,
        });

        // Create a readable stream
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of chatCompletion) {
                        const content = chunk.choices[0]?.delta?.content || '';
                        if (content) {
                            const data = encoder.encode(`data: ${JSON.stringify({ content })}\n\n`);
                            controller.enqueue(data);
                        }
                    }
                    controller.close();
                } catch (error) {
                    console.error('Stream error:', error);
                    controller.error(error);
                }
            },
        });

        return new Response(stream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive',
            },
        });
    } catch (error) {
        console.error('Chat API error:', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}