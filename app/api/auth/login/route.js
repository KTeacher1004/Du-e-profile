import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    
    const adminUsername = process.env.ADMIN_USERNAME || 'dulon';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    
    console.log('Environment check:', {
      adminUsername: adminUsername ? 'SET' : 'NOT SET',
      adminPassword: adminPassword ? 'SET' : 'NOT SET',
      jwtSecret: process.env.JWT_SECRET ? 'SET' : 'NOT SET'
    });
    
    if (!adminUsername || !adminPassword) {
      return NextResponse.json({ 
        error: 'Server configuration error',
        debug: {
          adminUsername: adminUsername ? 'SET' : 'NOT SET',
          adminPassword: adminPassword ? 'SET' : 'NOT SET'
        }
      }, { status: 500 });
    }
    
    if (username === adminUsername && password === adminPassword) {
      const token = jwt.sign(
        { username, isAdmin: true },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      return NextResponse.json({ 
        success: true, 
        token,
        message: 'Đăng nhập thành công' 
      });
    } else {
      return NextResponse.json({ 
        error: 'Tên đăng nhập hoặc mật khẩu không đúng' 
      }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
