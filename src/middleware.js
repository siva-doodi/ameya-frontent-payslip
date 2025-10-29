// middleware.js
import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token"); // check auth token in cookies

  if (!token) {
    // If no token, redirect to login
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // If token exists, allow page load
  return NextResponse.next();
}

export const config = {
 matcher: ["/dashboard", "/payslip"], 
};
