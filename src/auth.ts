import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { db } from "@/lib/db";
import { loginSchema } from "@/lib/validation/auth";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 30 },
  pages: { signIn: "/login" },
  providers: [Credentials({
    credentials: { email: {}, password: {} },
    authorize: async (raw) => {
      const parsed = loginSchema.safeParse(raw); if (!parsed.success) return null;
      const user = await db.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
      if (!user || !user.emailVerified || user.status !== "ACTIVE") return null;
      if (!(await compare(parsed.data.password, user.passwordHash))) return null;
      return { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status };
    }
  })],
  callbacks: {
    jwt: async ({ token, user }) => { if (user) { token.id=user.id!; token.role=user.role; token.status=user.status; } return token; },
    session: async ({ session, token }) => { if (session.user) { session.user.id=token.id; session.user.role=token.role; session.user.status=token.status; } return session; }
  }
});
