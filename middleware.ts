import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const expectedUser = "demo";
  const expectedPass = process.env.BASIC_AUTH_PASSWORD ?? "devpass";
  const expected = "Basic " + btoa(`${expectedUser}:${expectedPass}`);

  if (authHeader === expected) {
    return NextResponse.next();
  }
  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Game Score Demo"' },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
