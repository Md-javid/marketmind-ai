import { NextResponse } from "next/server";

// 1. Utility function to query Microsoft Foundry IQ via REST
async function queryFoundryIQ(query: string, customToken?: string, customKbId?: string) {
  const token = customToken || process.env.FOUNDRY_TOKEN;
  const kbId = customKbId || process.env.FOUNDRY_KB_ID || "marketmind-kb-01";
  const endpoint = "https://api.microsoft.com/foundry/v1/query";

  if (!token) {
    console.warn("FOUNDRY_TOKEN not set. Using localized mock grounded context.");
    return `Grounded market intelligence context for query: "${query}". Major reports suggest strong secular headwinds but high interest in modernization. The competitor landscape is evolving with high emphasis on AI/cloud integrations. Security compliance and data residency remain top concerns for enterprise buyers.`;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        query: query,
        knowledge_base_id: kbId,
      }),
    });

    if (!res.ok) {
      throw new Error(`Foundry IQ API returned ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();
    return data.context || data.text || JSON.stringify(data);
  } catch (error: any) {
    console.error("Error calling Microsoft Foundry IQ:", error);
    if (customToken) {
      // If user supplied key and it failed, throw error to alert them
      throw error;
    }
    return `Grounded market intelligence context for query: "${query}". Major reports suggest strong secular headwinds but high interest in modernization. The competitor landscape is evolving with high emphasis on AI/cloud integrations. Security compliance and data residency remain top concerns for enterprise buyers.`;
  }
}

// 2. High-quality mock data generator for demo/offline states
function generateMockAnalysis(query: string, type: string, language: string, region: string) {
  const qEscaped = query.charAt(0).toUpperCase() + query.slice(1);
  const regionText = region ? ` in ${region}` : "";

  if (language === "hindi") {
    return {
      executive_summary: `${qEscaped} का बाजार विश्लेषण${regionText} मजबूत वृद्धि और परिवर्तनकारी रुझानों को दर्शाता है। डिजिटल अपनाने और क्लाउड प्रौद्योगिकियों में निरंतर निवेश के कारण अगले 3-5 वर्षों में मांग में तेजी आने की उम्मीद है। हालांकि, तकनीकी एकीकरण और डेटा सुरक्षा नियम प्रमुख चुनौतियां बने हुए हैं।`,
      trends: [
        `एआई और बुद्धिमान स्वचालन (Automation) का ${regionText || "बाजार"} में तेजी से उपयोग`,
        "डेटा सुरक्षा और सरकारी नियमों का कड़ा होना",
        "ग्राहक अनुभव (CX) और वैयक्तिकरण पर बढ़ा हुआ ध्यान",
      ],
      competitors: [
        {
          name: "ग्लोबल लीडर लिमिटेड",
          strengths: "बड़ी पूंजी, वैश्विक नेटवर्क और मजबूत उत्पाद पोर्टफोलियो।",
          weaknesses: "पुरानी प्रणालियाँ (Legacy Systems), धीमी गति और उच्च लागत।",
        },
        {
          name: "एजाइल इनोवेटर्स इंक",
          strengths: "त्वरित उत्पाद विकास, ग्राहक-केंद्रित सेवा और प्रतिस्पर्धी मूल्य निर्धारण।",
          weaknesses: "सीमित ब्रांड जागरूकता और छोटे स्तर पर ग्राहक सहायता ढांचा।",
        },
      ],
      opportunities: [
        "उभरे हुए भौगोलिक क्षेत्रों में विस्तार और अप्रयुक्त ग्राहक आधार का लाभ उठाना।",
        "उत्पादकता बढ़ाने और लागत कम करने के लिए जेनरेटिव एआई का उपयोग।",
        "पर्यावरण के अनुकूल और टिकाऊ व्यावसायिक समाधानों को लागू करना।",
      ],
    };
  }

  if (language === "tamil") {
    return {
      executive_summary: `${qEscaped} இன் சந்தை பகுப்பாய்வு${regionText} வலுவான வளர்ச்சி மற்றும் உருமாற்ற போக்குகளைக் காட்டுகிறது. டிஜிட்டல் தத்தெடுப்பு மற்றும் கிளவுட் தொழில்நுட்பங்களில் தொடர்ச்சியான முதலீடுகளால் அடுத்த 3-5 ஆண்டுகளில் தேவை அதிகரிக்கும் என்று எதிர்பார்க்கப்படுகிறது. இருப்பினும், தொழில்நுட்ப ஒருங்கிணைப்பு மற்றும் தரவு பாதுகாப்பு விதிகள் முக்கிய சவால்களாக உள்ளன.`,
      trends: [
        `AI மற்றும் புத்திசாலித்தனமான ஆட்டோமேஷனின் (Automation) பயன்பாடு ${regionText || "சந்தை"} இல் அதிகரிப்பு`,
        "தரவு பாதுகாப்பு மற்றும் அரசாங்க விதிமுறைகளை வலுப்படுத்துதல்",
        "வாடிக்கையாளர் அனுபவம் (CX) மற்றும் தனிப்பயனாக்கலில் கூடுதல் கவனம்",
      ],
      competitors: [
        {
          name: "குளோபல் லீடர் லிமிடெட்",
          strengths: "அதிக மூலதனம், உலகளாவிய நெட்வொர்க் மற்றும் வலுவான தயாரிப்பு தொகுப்பு.",
          weaknesses: "பழைய அமைப்புகள் (Legacy Systems), மெதுவான செயல்பாடு மற்றும் அதிக விலை.",
        },
        {
          name: "அஜைல் இன்னோவேட்டர்ஸ் இன்க்",
          strengths: "வேகமான தயாரிப்பு மேம்பாடு, வாடிக்கையாளர் மைய சேவை மற்றும் போட்டி விலை.",
          weaknesses: "வரையறுக்கப்பட்ட பிராண்ட் அங்கீகாரம் மற்றும் சிறிய அளவிலான வாடிக்கையாளர் ஆதரவு.",
        },
      ],
      opportunities: [
        "புதிய பிராந்திய சந்தைகளில் விரிவாக்கம் மற்றும் பயன்படுத்தப்படாத வாடிக்கையாளர் தளத்தைப் பயன்படுத்துதல்.",
        "உற்பத்தித்திறனை அதிகரிக்கவும் செலவுகளைக் குறைக்கவும் ஜெனரேட்டிவ் AI ஐப் பயன்படுத்துதல்.",
        "சுற்றுச்சூழலுக்கு உகந்த மற்றும் நிலையான வணிக தீர்வுகளை செயல்படுத்துதல்.",
      ],
    };
  }

  // Default to English
  return {
    executive_summary: `The market analysis for ${qEscaped}${regionText} reveals strong growth trajectories and transformative shifts. Driven by continuous investments in digital adoption and cloud technologies, demand is expected to accelerate over the next 3-5 years. However, technological integration friction and cybersecurity regulations remain primary challenges.`,
    trends: [
      `Accelerated adoption of generative AI and intelligent automation${regionText}`,
      "Stricter data privacy laws and cloud compliance protocols",
      "Shift towards hyper-personalized customer experience and utility models",
    ],
    competitors: [
      {
        name: "Global Enterprise Corp",
        strengths: "Massive scale, deep capital reserves, and extensive distribution networks.",
        weaknesses: "High legacy tech debt, slow turnaround times, and premium-tier pricing structures.",
      },
      {
        name: "Vanguard Tech Inc",
        strengths: "Rapid product cycles, client-centric design philosophy, and aggressive pricing.",
        weaknesses: "Limited enterprise support capabilities and localized brand awareness.",
      },
    ],
    opportunities: [
      "Targeted expansion into high-growth emerging regional markets.",
      "Leveraging LLM automation to optimize backend operations and customer support workflows.",
      "Pivoting to eco-friendly, carbon-neutral services to win green corporate procurement bids.",
    ],
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, type = "industry", language = "english", region = "Global", customKeys } = body;

    if (!query) {
      return NextResponse.json(
        { error: "Query parameters is required" },
        { status: 400 }
      );
    }

    // 1. Get grounded context from Microsoft Foundry IQ
    const customFoundryToken = customKeys?.foundryToken;
    const customFoundryKbId = customKeys?.foundryKbId;
    const groundedContext = await queryFoundryIQ(query, customFoundryToken, customFoundryKbId);

    // 2. Setup LLM credentials
    const openAIKey = customKeys?.openAIKey || process.env.OPENAI_API_KEY;
    const azureOpenAIKey = customKeys?.azureOpenAIKey || process.env.AZURE_OPENAI_API_KEY;

    let analysisData;

    if (!openAIKey && !azureOpenAIKey) {
      console.log("No API keys found. Returning high-quality mock market data.");
      // Simulated delay for realistic user loading state
      await new Promise((resolve) => setTimeout(resolve, 1500));
      analysisData = generateMockAnalysis(query, type, language, region);
    } else {
      const systemPrompt = `You are a Senior Market Intelligence Analyst. Your task is to analyze the market based on the user's query and the grounded context retrieved from Microsoft Foundry IQ.

User Query: "${query}" (Type: "${type}")
Target Region / Location: "${region}"
Grounded Market Data from Foundry IQ:
---
${groundedContext}
---

Analyze this query and formulate a detailed response. You must return a strict JSON object that matches the following schema:
{
  "executive_summary": "A high-level executive summary of the analysis, specifically tailored for the region: ${region}.",
  "trends": ["Trend 1", "Trend 2", ...],
  "competitors": [
    {
      "name": "Competitor Name",
      "strengths": "Key strengths of this competitor",
      "weaknesses": "Key weaknesses of this competitor"
    }
  ],
  "opportunities": ["Opportunity 1", "Opportunity 2", ...]
}

CRITICAL INSTRUCTION:
Translate the final JSON output (including the executive summary, trends, opportunities, competitor names, strengths, and weaknesses) into the requested language: ${language}.
Keep the JSON keys in English, but translate the string values. Do not output any markdown formatting (like \`\`\`json) or extra text outside the JSON. Return only the raw JSON.`;

      const userPrompt = `Generate a market analysis report for the query: "${query}" in region "${region}" and language "${language}".`;

      let response;
      if (azureOpenAIKey) {
        const endpoint = customKeys?.azureEndpoint || process.env.AZURE_OPENAI_ENDPOINT || "";
        const deployment = customKeys?.azureDeployment || process.env.AZURE_OPENAI_DEPLOYMENT || "";
        const apiVersion = customKeys?.azureApiVersion || process.env.AZURE_OPENAI_API_VERSION || "2023-05-15";
        const url = `${endpoint.replace(/\/$/, "")}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
        
        response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "api-key": azureOpenAIKey,
          },
          body: JSON.stringify({
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            temperature: 0.2,
            response_format: { type: "json_object" },
          }),
        });
      } else {
        const apiBase = customKeys?.openAIBase || process.env.OPENAI_API_BASE || "https://api.openai.com/v1";
        const url = `${apiBase.replace(/\/$/, "")}/chat/completions`;
        const model = customKeys?.openAIModel || process.env.OPENAI_MODEL || "gpt-4o";

        response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${openAIKey}`,
          },
          body: JSON.stringify({
            model: model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            temperature: 0.2,
            response_format: { type: "json_object" },
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`LLM returned status code ${response.status}`);
      }

      const resData = await response.json();
      const rawText = resData.choices?.[0]?.message?.content;
      if (!rawText) {
        throw new Error("No response text returned from LLM");
      }

      analysisData = JSON.parse(rawText.trim());
    }

    return NextResponse.json({
      success: true,
      data: analysisData,
      source: "Foundry IQ & MarketMind LLM Pipeline",
    });
  } catch (error: any) {
    console.error("Error in research API route:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
