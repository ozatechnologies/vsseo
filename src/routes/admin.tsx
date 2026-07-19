import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { listLeads, updateLeadStatus } from "@/lib/leads.functions";
import { Header } from "@/components/Header";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin | Viva Skin Clinic" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

interface Lead {
  id: string; name: string; mobile: string; city: string|null; concern: string|null;
  language: string|null; problem_duration: string|null; preferred_mode: string|null;
  preferred_location: string|null;
  source: string|null; status: string; created_at: string; chat_summary: string|null;
  message: string|null;
}

function AdminPage() {
  const list = useServerFn(listLeads);
  const updateStatus = useServerFn(updateLeadStatus);
  const [creds, setCreds] = useState<{email:string;password:string}|null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [selected, setSelected] = useState<Lead|null>(null);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("viva_admin") : null;
    if (saved) setCreds(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (!creds) return;
    list({ data: creds }).then((r) => setLeads(r.leads as Lead[])).catch((e) => {
      setError(e.message); setCreds(null); localStorage.removeItem("viva_admin");
    });
  }, [creds, list]);

  if (!creds) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
        <form onSubmit={(e)=>{e.preventDefault(); const c={email,password}; localStorage.setItem("viva_admin",JSON.stringify(c)); setCreds(c);}} className="w-full max-w-sm bg-card border border-border rounded-2xl p-6 shadow-elegant space-y-3">
          <h1 className="text-2xl font-semibold text-primary">Admin Login</h1>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <button className="w-full rounded-full bg-primary text-primary-foreground py-2.5 text-sm">Login</button>
        </form>
      </div>
    );
  }

  const filtered = leads.filter((l) => {
    const s = q.toLowerCase();
    if (s && !(l.name?.toLowerCase().includes(s) || l.mobile?.includes(s))) return false;
    if (filter && l.concern !== filter) return false;
    if (statusFilter && l.status !== statusFilter) return false;
    if (locationFilter && (l.preferred_location || "Not selected") !== locationFilter) return false;
    return true;
  });

  const today = new Date().toDateString();
  const todaysCount = leads.filter((l) => new Date(l.created_at).toDateString() === today).length;
  const pending = leads.filter((l) => l.status === "new").length;
  const topConcern = Object.entries(leads.reduce<Record<string,number>>((a,l)=>{ if(l.concern){a[l.concern]=(a[l.concern]||0)+1} return a; },{})).sort((a,b)=>b[1]-a[1])[0]?.[0] || "—";
  const concerns = Array.from(new Set(leads.map((l) => l.concern).filter(Boolean))) as string[];

  function exportCSV() {
    const headers = ["Name","Mobile","City","Concern","Location","Language","Duration","Mode","Source","Status","Created"];
    const rows = filtered.map((l) => [l.name, l.mobile, l.city, l.concern, l.preferred_location, l.language, l.problem_duration, l.preferred_mode, l.source, l.status, l.created_at]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `viva-leads-${Date.now()}.csv`; a.click();
  }

  async function setStatus(id: string, status: string) {
    await updateStatus({ data: { ...creds!, id, status } });
    setLeads((ls) => ls.map((l) => l.id === id ? { ...l, status } : l));
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-primary">Admin Dashboard</h1>
          <button onClick={()=>{localStorage.removeItem("viva_admin"); setCreds(null);}} className="text-sm text-muted-foreground hover:text-primary">Logout</button>
        </div>
        <div className="grid sm:grid-cols-4 gap-3 mb-6">
          {[["Total leads", leads.length],["Today", todaysCount],["Pending", pending],["Top concern", topConcern]].map(([k,v]) => (
            <div key={k as string} className="rounded-2xl bg-card border border-border p-5 shadow-card">
              <p className="text-xs text-muted-foreground uppercase">{k}</p>
              <p className="mt-1 text-2xl font-semibold text-primary">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search name/mobile" className="rounded-lg border border-input bg-background px-3 py-2 text-sm" />
          <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="rounded-lg border border-input bg-background px-3 py-2 text-sm">
            <option value="">All concerns</option>
            {concerns.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={locationFilter} onChange={(e)=>setLocationFilter(e.target.value)} className="rounded-lg border border-input bg-background px-3 py-2 text-sm">
            <option value="">All locations</option>
            {["Surat","Ahmedabad","Not selected"].map((l) => <option key={l}>{l}</option>)}
          </select>
          <select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)} className="rounded-lg border border-input bg-background px-3 py-2 text-sm">
            <option value="">All status</option>
            {["new","contacted","booked","closed"].map((s)=> <option key={s}>{s}</option>)}
          </select>
          <button onClick={exportCSV} className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm">Export CSV</button>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left">
              <tr>{["Name","Mobile","City","Concern","Location","Mode","Lang","Status","Created",""].map((h)=> <th key={h} className="p-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="border-t border-border hover:bg-secondary/30">
                  <td className="p-3">{l.name}</td>
                  <td className="p-3"><a href={`tel:${l.mobile}`} className="text-primary">{l.mobile}</a></td>
                  <td className="p-3">{l.city}</td>
                  <td className="p-3">{l.concern}</td>
                  <td className="p-3">
                    <span className={`text-[10px] rounded-full px-2 py-0.5 ${l.preferred_location === "Surat" ? "bg-primary/10 text-primary" : l.preferred_location === "Ahmedabad" ? "bg-accent/40" : "bg-muted text-muted-foreground"}`}>
                      {l.preferred_location || "Not selected"}
                    </span>
                  </td>
                  <td className="p-3">{l.preferred_mode}</td>
                  <td className="p-3">{l.language}</td>
                  <td className="p-3">
                    <select value={l.status} onChange={(e)=>setStatus(l.id, e.target.value)} className="rounded border border-input bg-background px-2 py-1 text-xs">
                      {["new","contacted","booked","closed"].map((s)=> <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="p-3 text-xs">{new Date(l.created_at).toLocaleString()}</td>
                  <td className="p-3"><button onClick={()=>setSelected(l)} className="text-primary text-xs">View</button></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={10} className="p-6 text-center text-muted-foreground">No leads</td></tr>}
            </tbody>
          </table>
        </div>
        {selected && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={()=>setSelected(null)}>
            <div className="bg-card rounded-2xl max-w-lg w-full p-6 max-h-[80vh] overflow-y-auto" onClick={(e)=>e.stopPropagation()}>
              <h3 className="text-xl font-semibold text-primary">{selected.name}</h3>
              <p className="text-sm text-muted-foreground">{selected.mobile} • {selected.city}</p>
              <dl className="mt-4 text-sm space-y-2">
                <div><dt className="text-muted-foreground">Concern</dt><dd>{selected.concern}</dd></div>
                <div><dt className="text-muted-foreground">Preferred Clinic Location</dt><dd>{selected.preferred_location || "Not selected"}</dd></div>
                <div><dt className="text-muted-foreground">Duration</dt><dd>{selected.problem_duration}</dd></div>
                <div><dt className="text-muted-foreground">Mode</dt><dd>{selected.preferred_mode}</dd></div>
                <div><dt className="text-muted-foreground">Source</dt><dd>{selected.source}</dd></div>
                <div><dt className="text-muted-foreground">Message</dt><dd>{selected.message}</dd></div>
                <div><dt className="text-muted-foreground">Chat summary</dt><dd className="whitespace-pre-wrap text-xs bg-secondary/40 rounded p-2">{selected.chat_summary}</dd></div>
              </dl>
              <button onClick={()=>setSelected(null)} className="mt-4 w-full rounded-full bg-primary text-primary-foreground py-2 text-sm">Close</button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
