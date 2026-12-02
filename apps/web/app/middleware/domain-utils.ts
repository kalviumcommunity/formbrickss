import { NextRequest } from "next/server";
import { env } from "@/lib/env";

const getPublicDomainUrl = (): URL | null => {
  const PUBLIC_URL = env.PUBLIC_URL;
  if (!PUBLIC_URL) return null;

  return new URL(PUBLIC_URL);
};

/**
 * Get the public domain from PUBLIC_URL environment variable
 */
export const getPublicDomainHost = (): string | null => {
  return getPublicDomainUrl()?.host ?? null;
};

/**
 * Check if PUBLIC_URL is configured (has a valid public domain)
 */
export const isPublicDomainConfigured = (): boolean => {
  return getPublicDomainHost() !== null;
};

const stripDefaultPort = (host: string, protocol: string): string => {
  const normalized = host.trim().toLowerCase();
  if (protocol === "https:" && normalized.endsWith(":443")) {
    return normalized.slice(0, -4);
  }
  if (protocol === "http:" && normalized.endsWith(":80")) {
    return normalized.slice(0, -3);
  }
  return normalized;
};

/**
 * Check if the current request is coming from the public domain
 */
export const isRequestFromPublicDomain = (request: NextRequest): boolean => {
  const host = request.headers.get("host");
  const publicDomainUrl = getPublicDomainUrl();

  if (!host || !publicDomainUrl) return false;

  return stripDefaultPort(host, publicDomainUrl.protocol) === publicDomainUrl.host.toLowerCase();
};
