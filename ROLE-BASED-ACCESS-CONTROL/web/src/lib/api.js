const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
export async function api(path, opts={}){
  const res = await fetch(`${API_BASE}/api${path}`, { credentials: 'include', headers: {'Content-Type':'application/json'}, ...opts });
  if(!res.ok) throw new Error((await res.json()).message || 'Request failed');
  return res.json();
}