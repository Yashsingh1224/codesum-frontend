// src/api.js
export const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }
  return res.json();
}

export const api = {
  health: () => http("GET", "/"),
  languages: () => http("GET", "/languages"),
  // execute: (payload) => http("POST", "/execute", payload), // We don't need this anymore for this workflow
  
  // Updated submit to take 'subset'
  submit: (problemId, payload, subset = "all") => 
    http("POST", `/submit/${problemId}?subset=${subset}`, payload),
  
  getProblem: (problemId) => http("GET", `/problem/${problemId}`),
  submission: (token) => http("GET", `/submission/${token}`),
  debugEnv: () => http("GET", "/debug-env"),
};