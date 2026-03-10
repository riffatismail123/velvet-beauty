// src/app/api/admin/login/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Check if env variables exist
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      return NextResponse.json(
        { error: "Admin credentials not set in environment" },
        { status: 500 }
      );
    }

    // Validate credentials
    if (email === adminEmail && password === adminPassword) {
      const res = NextResponse.json({ success: true, message: "Admin logged in" });

      // Set cookie
      res.cookies.set({
        name: "isAdmin",
        value: "true",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 day
        httpOnly: true, // prevent JS access
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production", // only on HTTPS
      });

      return res;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}