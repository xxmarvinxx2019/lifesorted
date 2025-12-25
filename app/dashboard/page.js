"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { calculatePriority, getPriorityReason } from "@/lib/priority";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdSense from "@/components/AdSense";

const ITEMS_PER_PAGE = 5;

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [importance, setImportance] = useState(2);

  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  /* ---------------- INIT ---------------- */

  useEffect(() => {
    async function init() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.push("/login");
        return;
      }

      setUser(data.user);

      const { data: profile } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", data.user.id)
        .single();

      setIsPremium(profile?.is_premium || false);

      await loadItems(data.user.id, page);
      setLoading(false);
    }

    init();
  }, [router]);

  useEffect(() => {
    if (user) {
      loadItems(user.id, page);
    }
  }, [page]);

  /* ---------------- DATA ---------------- */

  async function loadItems(userId, currentPage) {
    const from = (currentPage - 1) * ITEMS_PER_PAGE;
    const to = from + ITEMS_PER_PAGE - 1;

    const { data, count } = await supabase
      .from("responsibilities")
      .select("*", { count: "exact" })
      .eq("user_id", userId)
      .neq("status", "done")
      .order("created_at", { ascending: false })
      .range(from, to);

    setItems(data || []);
    setTotalCount(count || 0);
  }

  function getTodayFocus(items) {
    return items
      .map((item) => ({
        ...item,
        score: calculatePriority(item),
        reason: getPriorityReason(item),
      }))
      .filter((i) => i.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }

  async function handleAdd() {
    if (!title.trim()) return;

    await supabase.from("responsibilities").insert({
      user_id: user.id,
      title,
      category,
      importance,
    });

    setTitle("");
    setCategory("General");
    setImportance(2);
    setPage(1);
    loadItems(user.id, 1);
  }

  async function markDone(id) {
    await supabase
      .from("responsibilities")
      .update({ status: "done" })
      .eq("id", id);

    loadItems(user.id, page);
  }

  async function snoozeItem(id) {
    const d = new Date();
    d.setDate(d.getDate() + 1);

    await supabase
      .from("responsibilities")
      .update({ snoozed_until: d.toISOString().split("T")[0] })
      .eq("id", id);

    loadItems(user.id, page);
  }

  if (loading) {
    return <div className="p-6 text-slate-600">Loading…</div>;
  }

  const todayFocus = getTodayFocus(items);
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  /* ---------------- UI ---------------- */

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Navbar user={user} />

      <main className="max-w-3xl mx-auto px-6 pt-8 pb-12 space-y-10 flex-1">

        {/* TODAY’S FOCUS */}
        <section className="relative bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="absolute left-0 top-6 bottom-6 w-1 bg-blue-100 rounded-full" />

          <h2 className="text-lg font-semibold mb-4 tracking-tight">
            Today’s focus
          </h2>

          {todayFocus.length === 0 ? (
            <p className="text-sm text-slate-600 leading-relaxed">
              Nothing pressing today — enjoy the breathing room.
            </p>
          ) : (
            <ul className="space-y-3">
              {todayFocus.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between items-start border border-slate-200 rounded-xl p-4 transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                >
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.reason}
                    </p>
                  </div>

                  <div className="flex gap-4 text-sm">
                    <button
                      onClick={() => markDone(item.id)}
                      className="text-blue-600 hover:underline"
                    >
                      Done
                    </button>
                    <button
                      onClick={() => snoozeItem(item.id)}
                      className="text-slate-500 hover:underline"
                    >
                      Snooze
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ADD RESPONSIBILITY */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="font-semibold mb-4 tracking-tight">
            Add a responsibility
          </h3>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="e.g. Pay electricity bill"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>General</option>
              <option>Money</option>
              <option>Health</option>
              <option>Documents</option>
            </select>

            <select
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              value={importance}
              onChange={(e) => setImportance(Number(e.target.value))}
            >
              <option value={1}>Low</option>
              <option value={2}>Medium</option>
              <option value={3}>High</option>
            </select>

            <button
              onClick={handleAdd}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-2 text-sm font-medium"
            >
              Add
            </button>
          </div>
        </section>

        {/* ALL RESPONSIBILITIES */}
        <section className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-4 transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
            >
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-slate-600">
                {item.category} · {["Low", "Medium", "High"][item.importance - 1]}
              </p>
            </div>
          ))}

          {totalPages > 1 && (
            <div className="flex justify-between items-center pt-4 text-sm">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="text-blue-600 disabled:text-slate-400"
              >
                ← Previous
              </button>

              <span className="text-slate-600">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="text-blue-600 disabled:text-slate-400"
              >
                Next →
              </button>
            </div>
          )}
        </section>

        {!isPremium && (
  <div className="mt-8">
    <AdSense slot="1234567890" />
  </div>
)}

      </main>
      <Footer />
    </div>
  );
}
