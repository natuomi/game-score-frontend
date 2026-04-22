/**
 * API client for game-score-api
 * Base URL: http://13.114.19.198:8080
 *
 * NOTE: CORS issues may occur during local development because the backend
 * does not yet have CORS headers configured.
 * This will be resolved after Vercel deployment (requests from the production
 * domain will be whitelisted on the backend).
 * If you hit CORS errors locally, deploy to Vercel first and test from there.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://13.114.19.198:8080";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface RankingEntry {
  rank: number;
  player_name: string;
  score: number;
  created_at: string;
}

export interface RankingResponse {
  rankings: RankingEntry[];
  cached: boolean;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

export interface ScoreResponse {
  id: number;
  user_id: number;
  score: number;
  created_at: string;
}

export interface ApiError {
  message: string;
  status: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      message = body.message || body.error || message;
    } catch {
      // ignore JSON parse error
    }
    const err: ApiError = { message, status: res.status };
    throw err;
  }

  return res.json() as Promise<T>;
}

function authHeader(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function register(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  return request<AuthResponse>("/api/v1/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}

export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  return request<AuthResponse>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

// ─── Rankings ─────────────────────────────────────────────────────────────────

export async function getRankings(): Promise<RankingResponse> {
  return request<RankingResponse>("/api/v1/rankings");
}

// ─── Scores ───────────────────────────────────────────────────────────────────

export async function postScore(
  score: number,
  token: string
): Promise<ScoreResponse> {
  return request<ScoreResponse>("/api/v1/scores", {
    method: "POST",
    headers: authHeader(token),
    body: JSON.stringify({ score }),
  });
}

// ─── Token helpers (localStorage) ────────────────────────────────────────────

export const TOKEN_KEY = "game_score_token";

export function saveToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function getToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

export function removeToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}
