import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      _id: string;
      name: string;
      email: string;
      role: string;
      phone: string;
      cartId: string;
    };
    tokenRes: string;
  }

  interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    phone: string;
    cartId: string;
    tokenRes: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    _id: string;
    name: string;
    email: string;
    role: string;
    phone: string;
    cartId: string;
    tokenRes: string;
  }
}