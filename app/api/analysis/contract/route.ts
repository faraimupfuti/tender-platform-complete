// API route: /api/analysis/contract
import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * POST /api/analysis/contract
 * Analyze contract using AI
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { contractText, documentType = 'contract' } = body;

    if (!contractText) {
      return NextResponse.json(
        { success: false, error: 'contractText is required' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'AI service not configured' },
        { status: 500 }
      );
    }

    // Prepare the analysis prompt
    const analysisPrompt = `You are an expert procurement and contract analyst. Analyze the following ${documentType} and provide a comprehensive analysis in JSON format.

${documentType.toUpperCase()}:
${contractText}

Provide your analysis in the following JSON structure:
{
  "summary": "Brief 2-3 sentence summary of the document",
  "documentType": "${documentType}",
  "keyTerms": [
    {
      "term": "Term name",
      "value": "Extracted value",
      "importance": "high|medium|low"
    }
  ],
  "budget": {
    "min": number or null,
    "max": number or null,
    "currency": "USD" or other,
    "confidence": 0-1
  },
  "timeline": {
    "deadline": "date string or null",
    "duration": "description",
    "startDate": "date string or null"
  },
  "risks": [
    {
      "risk": "Risk description",
      "severity": "high|medium|low",
      "mitigation": "Suggested mitigation"
    }
  ],
  "compliance": {
    "status": "compliant|non-compliant|unclear",
    "requirements": ["List of compliance requirements"],
    "missingItems": ["Items that may be missing"],
    "confidence": 0-1
  },
  "paymentTerms": {
    "terms": "Description of payment terms",
    "daysToPayment": number or null,
    "industry_average": number or null
  },
  "liabilities": {
    "indemnification": "Description or null",
    "insurance": "Description or null",
    "limitOfLiability": "Amount or description or null"
  },
  "recommendations": [
    "Actionable recommendation 1",
    "Actionable recommendation 2"
  ],
  "overallScore": 0-100,
  "confidence": 0-1
}

Ensure all responses are valid JSON that can be parsed. Return ONLY the JSON object, no additional text.`;

    // Call Claude API
    const message = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: analysisPrompt,
        },
      ],
    });

    // Extract the text response
    const responseText = message.content
      .filter((block) => block.type === 'text')
      .map((block) => (block.type === 'text' ? block.text : ''))
      .join('');

    // Parse JSON response
    let analysis;
    try {
      analysis = JSON.parse(responseText);
    } catch (parseError) {
      // Try to extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse AI response as JSON');
      }
    }

    return NextResponse.json({
      success: true,
      data: analysis,
      metadata: {
        model: 'claude-opus-4-6',
        tokensUsed: message.usage?.input_tokens || 0,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Contract analysis error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Contract analysis failed';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

/**
 * POST /api/analysis/vendor-match
 * Find matching vendors for a tender
 */
export async function matchVendors(request: NextRequest) {
  try {
    const body = await request.json();
    const { tenderDescription, requirements = [], budget, timeline } = body;

    if (!tenderDescription) {
      return NextResponse.json(
        { success: false, error: 'tenderDescription is required' },
        { status: 400 }
      );
    }

    const matchingPrompt = `You are a procurement expert helping match vendors to tenders. Based on the tender details, suggest the best vendor match criteria and scoring in JSON format.

TENDER DETAILS:
Description: ${tenderDescription}
Requirements: ${requirements.join(', ')}
Budget: ${budget ? `$${budget.min}-$${budget.max}` : 'Not specified'}
Timeline: ${timeline || 'Not specified'}

Provide suggested vendor matching criteria in JSON:
{
  "matchingCriteria": [
    {
      "criterion": "Criterion name",
      "weight": 0-1,
      "description": "Description"
    }
  ],
  "suggestedVendorTypes": ["Type 1", "Type 2"],
  "requiredCertifications": ["Cert 1", "Cert 2"],
  "scoringGuidelines": {
    "minScore": 0-1,
    "passScore": 0-1,
    "preferredScore": 0-1
  },
  "redFlags": ["Flag 1", "Flag 2"],
  "recommendations": ["Rec 1"]
}`;

    const message = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1500,
      messages: [
        {
          role: 'user',
          content: matchingPrompt,
        },
      ],
    });

    const responseText = message.content
      .filter((block) => block.type === 'text')
      .map((block) => (block.type === 'text' ? block.text : ''))
      .join('');

    let criteria;
    try {
      criteria = JSON.parse(responseText);
    } catch {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        criteria = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse vendor matching criteria');
      }
    }

    return NextResponse.json({
      success: true,
      data: criteria,
    });
  } catch (error) {
    console.error('Vendor matching error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Vendor matching failed';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
