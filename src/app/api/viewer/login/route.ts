import { NextResponse } from "next/server";
import { prisma, ensureDbInitialized } from "@/lib/prisma";
import {
  ADMIN_COOKIE_MAX_AGE,
  VIEWER_COOKIE_NAME,
  createViewerSessionToken,
  getViewerSessionFromCookies,
  isAdminAuthenticated,
  verifyPassword,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (isAdminAuthenticated()) {
    return NextResponse.json({ authenticated: true, role: "ADMIN" });
  }
  const session = getViewerSessionFromCookies();
  if (!session) {
    return NextResponse.json({ authenticated: false });
  }
  await ensureDbInitialized();
  const user = await prisma.viewerUser.findUnique({
    where: { id: session.userId },
    select: { id: true, name: true, username: true, isActive: true },
  });
  if (!user || !user.isActive) {
    return NextResponse.json({ authenticated: false });
  }
  return NextResponse.json({ authenticated: true, role: "VIEWER", user });
}

export async function POST(request: Request) {
  try {
    await ensureDbInitialized();
    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: "Login ID and password are required." },
        { status: 400 }
      );
    }

    const user = await prisma.viewerUser.findUnique({ where: { username } });
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { success: false, error: "Invalid Login ID or password." },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { success: false, error: "Your account is currently disabled by Admin." },
        { status: 403 }
      );
    }

    const token = createViewerSessionToken(user.id, user.username);
    const response = NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, username: user.username },
    });
    response.cookies.set(VIEWER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: ADMIN_COOKIE_MAX_AGE,
    });
    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(VIEWER_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
