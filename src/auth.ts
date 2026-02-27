import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Route",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        // 1️⃣ Login
        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          }
        );

        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.message);
        }

        let cartId = payload.user._id;

        // 2️⃣ Try Get Cart
        try {
          const cartResponse = await fetch(
            "https://ecommerce.routemisr.com/api/v1/cart",
            {
              headers: {
                Authorization: `Bearer ${payload.token}`,
              },
            }
          );

          if (cartResponse.ok) {
            const cartData = await cartResponse.json();
            cartId = cartData?.data?.cartOwner || payload.user._id;
          }
        } catch {
          console.log("No cart yet, using fallback user id");
        }

        // 👇 رجع بيانات واضحة وبسيطة
        return {
          id: payload.user._id,
          _id: payload.user._id,
          name: payload.user.name,
          email: payload.user.email,
          role: payload.user.role,
          phone: payload.user.phone,
          cartId,
          tokenRes: payload.token,
        };
      },
    }),
  ],

  pages: {
    signIn: "/login",
    error: "/login",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
        token.phone = user.phone;
        token.cartId = user.cartId;
        token.tokenRes = user.tokenRes;
      }
      return token;
    },

    async session({ session, token }) {
      session.user = {
        _id: token._id as string,
        name: token.name as string,
        email: token.email as string,
        role: token.role as string,
        phone: token.phone as string,
        cartId: token.cartId as string,
      };

      session.tokenRes = token.tokenRes as string;

      return session;
    },
  },
};