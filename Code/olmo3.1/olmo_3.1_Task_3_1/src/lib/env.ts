import { import.meta.env } from "next/server";

export function getEnv() {
  return {
    DB_HOST: import.meta.env.DB_HOST || "localhost",
    DB_USER: import.meta.env.DB_USER || "root",
    DB_PASSWORD: import.meta.env.DB_PASSWORD || "",
    DB_NAME: import.meta.env.DB_NAME || "kundenverwaltung"
  };
}