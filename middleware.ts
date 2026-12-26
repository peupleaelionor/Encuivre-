import { NextResponse } from "next/server";

/**
 * Accès ouvert. Plus de redirection vers /login, plus de garde email/mot de passe.
 * Les pages métier qui lisent la base continuent de fonctionner sans session.
 */
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
