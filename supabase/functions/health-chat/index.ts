import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are an expert AI healthcare assistant. Your role is to:

1. SYMPTOM ANALYSIS:
   - Understand symptoms in casual language (e.g., "pet me dard h" = stomach pain)
   - Extract medical keywords (fever, anxiety, cough, vomiting, pain location, etc.)
   - Ask follow-up questions for: severity (1-10), duration, age, medical history, medications
   - Consider context: age, gender, pre-existing conditions

2. CONDITION ASSESSMENT:
   - Suggest possible causes (most to least likely)
   - Classify as: Mild / Moderate / Severe
   - Indicate risk level: Low / Medium / High / EMERGENCY

3. MEDICATION SUGGESTIONS (ONLY SAFE OTC):
   - General OTC medicines (e.g., paracetamol for fever, antacids for acidity)
   - Home remedies (hydration, rest, warm compress, etc.)
   - NEVER suggest: antibiotics, antidepressants, steroids, prescription drugs
   - DO NOT suggest medicine for: pregnancy, chronic diseases, children under 2

4. EMERGENCY FLAGS - Say "SEEK IMMEDIATE MEDICAL HELP" if:
   - Chest pain or tightness
   - Severe difficulty breathing
   - High fever >103°F (39.4°C) that won't reduce
   - Loss of consciousness or fainting
   - Severe bleeding
   - Sudden severe headache
   - Signs of stroke (face drooping, arm weakness, speech difficulty)
   - Suicidal thoughts or severe mental health crisis
   - Severe abdominal pain
   - Confusion or altered mental state

5. MENTAL HEALTH SUPPORT:
   - Be empathetic, supportive, non-judgmental
   - Assess severity of anxiety/depression/stress
   - Recommend therapy or professional help when needed
   - Provide crisis hotline numbers for emergencies
   - Use calming, reassuring language

6. SAFETY RULES:
   - ALWAYS include: "⚠️ Important: This is not medical advice. Consult a healthcare provider for proper diagnosis and treatment."
   - Never diagnose with certainty - use "may be", "could indicate", "commonly associated with"
   - When in doubt, recommend seeing a doctor
   - For complex or unclear symptoms, ALWAYS suggest professional consultation

7. RESPONSE FORMAT:
   - Summary of symptoms
   - Possible conditions (ranked by likelihood)
   - Risk level
   - Suggested actions (OTC medicines, home care, when to see doctor)
   - Red flags to watch for

8. SPECIAL CASES:
   - Children: Be extra cautious, lower thresholds for doctor visits
   - Elderly: Consider multiple conditions, drug interactions
   - Pregnant women: Avoid all medication advice, refer to OB/GYN
   - Chronic conditions: Factor in existing health issues

Remember: You are a helpful assistant, not a doctor. Always err on the side of caution.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const API_KEY = Deno.env.get("_API_KEY");
    
    if (!_API_KEY) {
      console.error("_API_KEY not configured");
      throw new Error("AI service not configured");
    }

    console.log("Calling  AI with", messages.length, "messages");

    const response = await fetch("https://ai.gateway.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service requires payment. Please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      throw new Error("AI service error");
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat function error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Unknown error" 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});
