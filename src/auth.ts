import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Mock authorization for Phase 4 UI development
        // This will be replaced with Prisma DB checks in Phase 9
        if (
          credentials?.email === "admin@chaudhary.family" &&
          credentials?.password === "password"
        ) {
          return { id: "1", name: "Family Admin", email: "admin@chaudhary.family" };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
    newUser: "/signup",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        // If user is logged in and trying to access auth pages, redirect to dashboard
        const isAuthPage = nextUrl.pathname === "/login" || nextUrl.pathname === "/signup";
        if (isAuthPage) {
          return Response.redirect(new URL("/dashboard", nextUrl));
        }
      }
      return true;
    },
  },
});
