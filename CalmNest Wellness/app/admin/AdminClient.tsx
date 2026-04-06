"use client";

import { useState, useMemo, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteMessages } from "@/app/admin/actions";
import { logout } from "@/app/admin/actions";
import type { ContactMessage } from "@/lib/supabase";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminClient({
  messages,
  userEmail,
}: {
  messages: ContactMessage[];
  userEmail: string;
}) {
  const router = useRouter();
  const [localMessages, setLocalMessages] = useState<ContactMessage[]>(messages);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Filter messages based on search query
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return localMessages;
    return localMessages.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
    );
  }, [localMessages, search]);

  const allSelected =
    filtered.length > 0 && filtered.every((m) => selected.has(m.id));

  function toggleSelectAll() {
    if (allSelected) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((m) => m.id)));
    }
  }

  function toggleOne(id: string) {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  }

  function handleDelete() {
    const ids = Array.from(selected);
    setDeleteError(null);

    // Optimistically remove from UI immediately
    setLocalMessages((prev) => prev.filter((m) => !ids.includes(m.id)));
    setSelected(new Set());

    startTransition(async () => {
      const result = await deleteMessages(ids);
      if (result.error) {
        // Revert on failure
        setDeleteError(result.error);
        setLocalMessages(messages);
      } else {
        // Sync server state
        router.refresh();
      }
    });
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-stone-800">Contact Messages</h1>
            <p className="text-sm text-stone-500 mt-1">
              {filtered.length} of {localMessages.length}{" "}
              {localMessages.length === 1 ? "submission" : "submissions"}
            </p>
          </div>

          {/* User + Logout */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-stone-400">Signed in as</p>
              <p className="text-sm font-medium text-stone-700">{userEmail}</p>
            </div>
            <form action={logout}>
              <button
                type="submit"
                className="text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 px-4 py-2 rounded-full transition-colors duration-200"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>

        {/* Search + Bulk Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search Input */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, subject or message..."
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-stone-200 rounded-xl text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition bg-white"
            />
          </div>

          {/* Delete Button — visible when items are selected */}
          {selected.size > 0 && (
            <button
              onClick={handleDelete}
              disabled={isPending}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors duration-200 whitespace-nowrap"
            >
              🗑 Delete {selected.size} selected
            </button>
          )}
        </div>

        {/* Delete Error */}
        {deleteError && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
            {deleteError}
          </div>
        )}

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
            <p className="text-3xl mb-3">{search ? "🔍" : "📭"}</p>
            <h2 className="text-lg font-semibold text-stone-700 mb-1">
              {search ? "No messages match your search" : "No messages yet"}
            </h2>
            <p className="text-sm text-stone-400">
              {search
                ? "Try a different search term."
                : "When someone submits your contact form, their message will appear here."}
            </p>
          </div>
        ) : (
          <>
            {/* Select All Row */}
            <div className="flex items-center gap-3 px-2 mb-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
                className="w-4 h-4 accent-teal-600 cursor-pointer rounded"
              />
              <span className="text-xs text-stone-400 font-medium">
                {allSelected ? "Deselect all" : `Select all ${filtered.length}`}
              </span>
            </div>

            {/* Message Cards */}
            <div className="flex flex-col gap-4">
              {filtered.map((msg) => (
                <div
                  key={msg.id}
                  className={`bg-white rounded-2xl border transition-all duration-150 p-6 shadow-sm hover:shadow-md ${
                    selected.has(msg.id)
                      ? "border-teal-400 ring-1 ring-teal-300"
                      : "border-stone-200"
                  }`}
                >
                  {/* Top Row */}
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={selected.has(msg.id)}
                      onChange={() => toggleOne(msg.id)}
                      className="w-4 h-4 mt-1 accent-teal-600 cursor-pointer shrink-0 rounded"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                        <div>
                          <p className="font-semibold text-stone-800">{msg.name}</p>
                          <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                            <a
                              href={`mailto:${msg.email}`}
                              className="text-sm text-teal-600 hover:underline"
                            >
                              {msg.email}
                            </a>
                            {msg.phone && (
                              <span className="text-sm text-stone-400">
                                {msg.phone}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs bg-stone-100 text-stone-500 px-3 py-1 rounded-full font-medium">
                            {msg.subject}
                          </span>
                          <span className="text-xs text-stone-400 whitespace-nowrap">
                            {formatDate(msg.created_at)}
                          </span>
                        </div>
                      </div>

                      {/* Message */}
                      <p className="text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-4">
                        {msg.message}
                      </p>

                      {/* Reply Button */}
                      <div className="mt-4">
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(msg.email)}&su=${encodeURIComponent(`Re: ${msg.subject}`)}&body=${encodeURIComponent(`Hi ${msg.name},\n\nThank you for reaching out to CalmNest Wellness.\n\n`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-xs font-semibold text-teal-700 border border-teal-300 hover:bg-teal-50 px-4 py-1.5 rounded-full transition-colors duration-200"
                        >
                          Reply via Gmail →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
