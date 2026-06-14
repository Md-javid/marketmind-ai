import { NextResponse } from "next/server";

// High-quality mock strategy generator
function generateMockStrategy(query: string, language: string, region: string) {
  const qEscaped = query.charAt(0).toUpperCase() + query.slice(1);
  const regionText = region ? ` in ${region}` : "";

  if (language === "hindi") {
    return {
      strategy_title: `${qEscaped} के लिए 30-दिवसीय गो-टू-मार्केट रणनीति (${region})`,
      weeks: [
        {
          week_number: 1,
          theme: "सप्ताह 1: रणनीतिक तैयारी और स्थानीय आधारशिला",
          actions: [
            `आंतरिक टीमों को ${regionText || "लक्षित बाजार"} मुख्य लक्ष्यों और पैमानों के साथ संरेखित करें।`,
            `प्रमुख प्रतिस्पर्धियों के मूल्य निर्धारण और ${region || "स्थानीय"} सेवा मॉडलों का विस्तृत ऑडिट करें।`,
            "स्थानीय संदेश (Messaging) और विज्ञापन सामग्री के लिए ड्राफ्ट तैयार करें।",
          ],
        },
        {
          week_number: 2,
          theme: "सप्ताह 2: पायलट परीक्षण और शुरुआती प्रचार",
          actions: [
            "संभावित ग्राहकों के छोटे समूह के लिए प्रारंभिक ईमेल और आउटरीच अभियान शुरू करें।",
            "सुधार के क्षेत्रों को समझने के लिए शुरुआती पायलट फीडबैक चक्र स्थापित करें।",
            "लक्षित कीवर्ड और सोशल मीडिया विज्ञापनों का पहला सेट सक्रिय करें।",
          ],
        },
        {
          week_number: 3,
          theme: "सप्ताह 3: फीडबैक एकीकरण और व्यापक विज्ञापन",
          actions: [
            "पायलट समूह के फीडबैक के अनुसार मुख्य सेवाओं या मूल्य प्रस्तावों को अनुकूलित करें।",
            "बिक्री दल (Sales Team) को प्रतिस्पर्धियों की कमजोरियों का मुकाबला करने की तकनीक से लैस करें।",
            "उच्च प्रदर्शन करने वाले चैनलों पर विज्ञापन खर्च को 50% तक बढ़ाएं।",
          ],
        },
        {
          week_number: 4,
          theme: "सप्ताह 4: पूर्ण व्यावसायिक लॉन्च और दीर्घकालिक नियोजन",
          actions: [
            "सभी लक्षित डिजिटल और ऑफलाइन चैनलों पर पूर्ण वाणिज्यिक लॉन्च शुरू करें।",
            "सप्ताह 1-3 के डेटा का उपयोग करके ग्राहक रूपांतरण और ग्राहक अधिग्रहण लागत (CAC) को मापें।",
            "अगले 90-दिवसीय विकास लक्ष्यों और विस्तार रणनीतियों को अंतिम रूप दें।",
          ],
        },
      ],
    };
  }

  if (language === "tamil") {
    return {
      strategy_title: `${qEscaped} க்கான 30-நாள் கோ-டு-மார்க்கெட் உத்தி (${region})`,
      weeks: [
        {
          week_number: 1,
          theme: "வாரம் 1: மூலோபாய தயாரிப்பு மற்றும் அடித்தளம்",
          actions: [
            `உள் குழுக்களை முக்கிய குறிக்கோள்கள் மற்றும் ${region || "சந்தை"} இலக்கு அளவுகளுடன் சீரமைக்கவும்.`,
            `முக்கிய போட்டியாளர்களின் விலை மற்றும் ${region || "உள்ளூர்"} சேவை மாதிரிகளின் விரிவான தணிக்கையை மேற்கொள்ளவும்.`,
            "உள்ளூர் செய்தி (Messaging) மற்றும் விளம்பரப் பொருட்களுக்கான வரைவுகளை உருவாக்கவும்.",
          ],
        },
        {
          week_number: 2,
          theme: "வாரம் 2: முன்னோடி சோதனை மற்றும் ஆரம்ப விளம்பரம்",
          actions: [
            "சாத்தியமான வாடிக்கையாளர்களின் சிறிய குழுவிற்கு ஆரம்ப மின்னஞ்சல் மற்றும் அணுகல் பிரச்சாரங்களைத் தொடங்கவும்.",
            "மேம்பாட்டிற்கான பகுதிகளைப் புரிந்து கொள்ள ஆரம்ப முன்னோடி கருத்து சுழற்சிகளை நிறுவவும்.",
            "இலக்கு வைக்கப்பட்ட முக்கிய வார்த்தைகள் மற்றும் சமூக ஊடக விளம்பரங்களின் முதல் தொகுப்பை இயக்கவும்.",
          ],
        },
        {
          week_number: 3,
          theme: "வாரம் 3: பின்னூட்ட ஒருங்கிணைப்பு மற்றும் பரந்த விளம்பரம்",
          actions: [
            "முன்னோடி குழுவின் கருத்துக்கேற்ப முக்கிய சேவைகள் அல்லது மதிப்பு திட்டங்களை மேம்படுத்தவும்.",
            "போட்டிகளை எதிர்கொள்ளும் நுட்பங்களுடன் விற்பனைக் குழுவை தயார்படுத்தவும்.",
            "அதிக செயல்திறன் கொண்ட சேனல்களில் விளம்பரச் செலவை 50% அதிகரிக்கவும்.",
          ],
        },
        {
          week_number: 4,
          theme: "வாரம் 4: முழு வணிக வெளியீடு மற்றும் நீண்ட கால திட்டமிடல்",
          actions: [
            "அனைத்து இலக்கு டிஜிட்டல் மற்றும் ஆஃப்லைன் சேனல்களிலும் முழு அளவிலான வணிக வெளியீட்டைத் தொடங்கவும்.",
            "வாரம் 1-3 இன் தரவைப் பயன்படுத்தி வாடிக்கையாளர் மாற்றம் மற்றும் கையகப்படுத்தல் செலவை (CAC) அளவிடவும்.",
            "அடுத்த 90 நாட்களுக்கான வளர்ச்சி இலக்குகள் மற்றும் விரிவாக்க உத்திகளை இறுதி செய்யவும்.",
          ],
        },
      ],
    };
  }

  // Default to English
  return {
    strategy_title: `30-Day Go-To-Market Strategy for ${qEscaped} (${region})`,
    weeks: [
      {
        week_number: 1,
        theme: "Week 1: Strategic Alignment & Baseline Setup",
        actions: [
          `Establish core KPI dashboards and align product & marketing teams for the ${region} market.`,
          `Perform a deep audit on competitive pricing and service packages within ${region}.`,
          "Prepare value-proposition messaging and dedicated landing pages.",
        ],
      },
      {
        week_number: 2,
        theme: "Week 2: Closed Beta Launch & Demand Capture",
        actions: [
          "Deploy cold email campaigns and search ads targeting competitor weaknesses.",
          "Kick off a closed-pilot feedback loop with 10 high-value targets.",
          "Set up automated onboarding flows to monitor initial user experience friction.",
        ],
      },
      {
        week_number: 3,
        theme: "Week 3: Campaign Optimization & Sales Enablement",
        actions: [
          "Refine messaging and offer structure based on Week 2 pilot feedback.",
          "Provide sales teams with cheat sheets comparing competitor weaknesses.",
          "Increase advertising budget on high-performing segments by 40%.",
        ],
      },
      {
        week_number: 4,
        theme: "Week 4: General Launch & 90-Day Visioning",
        actions: [
          "Trigger public marketing campaigns across all key social and business channels.",
          "Analyze customer acquisition cost (CAC) and trial-to-paid conversion rates.",
          "Draft the 90-day expansion blueprint based on the initial month's performance data.",
        ],
      },
    ],
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, trends = [], competitors = [], opportunities = [], language = "english", region = "Global", customKeys } = body;

    if (!query) {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    const openAIKey = customKeys?.openAIKey || process.env.OPENAI_API_KEY;
    const azureOpenAIKey = customKeys?.azureOpenAIKey || process.env.AZURE_OPENAI_API_KEY;

    let strategyData;

    if (!openAIKey && !azureOpenAIKey) {
      console.log("No LLM keys found. Returning mock Go-To-Market strategy.");
      // Simulated delay for realistic UI transition
      await new Promise((resolve) => setTimeout(resolve, 1500));
      strategyData = generateMockStrategy(query, language, region);
    } else {
      const systemPrompt = `You are a Senior Strategic Growth Consultant. Your task is to generate a highly actionable '30-Day Go-To-Market Strategy' broken down by Week 1, Week 2, Week 3, and Week 4.
This strategy must build upon the following market dynamics:
Target Query: "${query}"
Target Region: "${region}"
Market Trends: ${JSON.stringify(trends)}
Competitors SWOT: ${JSON.stringify(competitors)}
Growth Opportunities: ${JSON.stringify(opportunities)}

You must return a strict JSON object that matches the following schema:
{
  "strategy_title": "Title of the 30-Day Strategy for ${region}",
  "weeks": [
    {
      "week_number": 1,
      "theme": "Theme of Week 1",
      "actions": ["Action 1", "Action 2", "Action 3"]
    },
    {
      "week_number": 2,
      "theme": "Theme of Week 2",
      "actions": ["Action 1", "Action 2", "Action 3"]
    },
    {
      "week_number": 3,
      "theme": "Theme of Week 3",
      "actions": ["Action 1", "Action 2", "Action 3"]
    },
    {
      "week_number": 4,
      "theme": "Theme of Week 4",
      "actions": ["Action 1", "Action 2", "Action 3"]
    }
  ]
}

CRITICAL INSTRUCTION:
Translate the strategy_title, themes, and actions into the requested language: ${language}.
Keep the JSON keys in English, but translate the string values. Do not output any markdown formatting (like \`\`\`json) or extra text outside the JSON. Return only the raw JSON.`;

      const userPrompt = `Generate a 30-day Go-To-Market strategy for "${query}" in region "${region}" and language "${language}".`;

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

      strategyData = JSON.parse(rawText.trim());
    }

    return NextResponse.json({
      success: true,
      data: strategyData,
    });
  } catch (error: any) {
    console.error("Error in strategy API route:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
