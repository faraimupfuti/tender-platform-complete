// API route: /api/auth/register
import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/auth/register
 * Register a new user
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, password, confirmPassword, companyName, industry, country, userType } =
      body;

    // Validate required fields
    const missingFields = [];
    if (!name) missingFields.push('name');
    if (!email) missingFields.push('email');
    if (!password) missingFields.push('password');
    if (!companyName) missingFields.push('companyName');
    if (!userType) missingFields.push('userType');

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Missing required fields: ${missingFields.join(', ')}`,
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate password match
    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, error: 'Passwords do not match' },
        { status: 400 }
      );
    }

    // Validate password strength
    if (password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // TODO: Check if user already exists
    // const existingUser = await db.users.findUnique({
    //   where: { email },
    // });
    // if (existingUser) {
    //   return NextResponse.json(
    //     { success: false, error: 'Email already registered' },
    //     { status: 409 }
    //   );
    // }

    // TODO: Hash password using bcrypt
    // const hashedPassword = await bcrypt.hash(password, 10);

    // TODO: Create user and organization in database
    // const organization = await db.organizations.create({
    //   data: {
    //     name: companyName,
    //     industry,
    //     country,
    //   },
    // });

    // const user = await db.users.create({
    //   data: {
    //     name,
    //     email,
    //     passwordHash: hashedPassword,
    //     organizationId: organization.id,
    //     userType,
    //   },
    // });

    // TODO: Generate JWT token
    // const token = jwt.sign(
    //   { userId: user.id, email: user.email },
    //   process.env.NEXTAUTH_SECRET,
    //   { expiresIn: '7d' }
    // );

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful',
        data: {
          user: {
            id: '1',
            name,
            email,
            userType,
            companyName,
          },
          // token,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    );
  }
}
