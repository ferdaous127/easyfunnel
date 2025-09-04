// lib/session.ts
import { SessionOptions } from "iron-session";

export interface SessionData {
  token?: string;
  user?: {
    id: number;
    name: string;
    username: string;
    email: string;
  };
}

export const defaultSession: SessionData = {};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET || "complex_password_at_least_32_characters_long_for_security",
  cookieName: "easyfunnel-session",
  cookieOptions: {
    // CORRECTION : Supprimer la propriété domain problématique
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 jours
    sameSite: "lax",
  },
};