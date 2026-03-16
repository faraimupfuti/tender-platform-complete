// API route: /api/tenders
import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/tenders
 * Fetch all tenders with optional filtering
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';
    const category = searchParams.get('category');
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    // TODO: Query database with filters
    // const tenders = await db.tenders.findMany({
    //   where: {
    //     ...(category && { category }),
    //     ...(status && { status }),
    //     ...(search && {
    //       OR: [
    //         { title: { contains: search, mode: 'insensitive' } },
    //         { description: { contains: search, mode: 'insensitive' } },
    //       ],
    //     }),
    //   },
    //   skip: (Number(page) - 1) * Number(limit),
    //   take: Number(limit),
    //   orderBy: { createdAt: 'desc' },
    // });

    // Mock response
    const mockTenders = [
      {
        id: '1',
        title: 'Enterprise Software Licensing',
        organization: 'Global Corp Ltd.',
        budget: { min: 100000, max: 500000 },
        deadline: '2024-04-15',
        status: 'active',
        category: 'Software',
        views: 342,
        bids: 12,
      },
    ];

    return NextResponse.json({
      success: true,
      data: mockTenders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: 1,
        totalPages: 1,
      },
    });
  } catch (error) {
    console.error('Error fetching tenders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tenders' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/tenders
 * Create a new tender
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = ['title', 'organizationId', 'budget', 'deadline'];
    const missing = requiredFields.filter((field) => !body[field]);

    if (missing.length > 0) {
      return NextResponse.json(
        { success: false, error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    // TODO: Save to database
    // const tender = await db.tenders.create({
    //   data: {
    //     title: body.title,
    //     description: body.description,
    //     organizationId: body.organizationId,
    //     budgetMin: body.budget.min,
    //     budgetMax: body.budget.max,
    //     deadline: new Date(body.deadline),
    //     category: body.category,
    //     status: 'draft',
    //   },
    // });

    const mockTender = {
      id: '1',
      ...body,
      status: 'draft',
      createdAt: new Date(),
    };

    return NextResponse.json(
      { success: true, data: mockTender },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating tender:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create tender' },
      { status: 500 }
    );
  }
}
