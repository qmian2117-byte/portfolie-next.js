"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LogOut,
  Mail,
  Search,
  CheckCircle,
  Archive,
  Trash2,
  Inbox,
  Filter,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
  FileText,
  User,
  Calendar,
  CornerUpLeft,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { Button } from "@/components/ui/button";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "UNREAD" | "READ" | "ARCHIVED";
  ipAddress: string;
  createdAt: string;
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const supabase = createClient();

  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);

  // Filters state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);

  // Details Modal
  const [selectedContact, setSelectedContact] = useState<ContactMessage | null>(null);

  // Stats
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    read: 0,
    archived: 0,
  });

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const url = new URL("/api/admin/contacts", window.location.origin);
      url.searchParams.set("page", currentPage.toString());
      url.searchParams.set("search", debouncedSearch);
      url.searchParams.set("status", statusFilter);

      const res = await fetch(url.toString());
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/admin/login");
          return;
        }
        throw new Error("Failed to load contact submissions.");
      }

      const data = await res.json();
      setContacts(data.contacts);
      setPagination(data.pagination);

      // Re-fetch stats count from complete set
      const statsUrl = new URL("/api/admin/contacts", window.location.origin);
      statsUrl.searchParams.set("limit", "1000"); // large limits to count all
      const statsRes = await fetch(statsUrl.toString());
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        const all: ContactMessage[] = statsData.contacts;
        setStats({
          total: all.length,
          unread: all.filter((c) => c.status === "UNREAD").length,
          read: all.filter((c) => c.status === "READ").length,
          archived: all.filter((c) => c.status === "ARCHIVED").length,
        });
      }
    } catch (err: any) {
      toast.error(err.message || "Could not fetch contact records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [currentPage, debouncedSearch, statusFilter]);

  const handleUpdateStatus = async (id: string, newStatus: "READ" | "UNREAD" | "ARCHIVED") => {
    setActionId(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update status.");
      }

      toast.success(`Message marked as ${newStatus.toLowerCase()}`);
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
      );

      // Update selected contact if active
      if (selectedContact && selectedContact.id === id) {
        setSelectedContact((prev) => (prev ? { ...prev, status: newStatus } : null));
      }

      // Update stats locally
      setStats((prev) => {
        const original = contacts.find((c) => c.id === id);
        if (!original) return prev;
        const oldStatus = original.status;

        const updatedStats = { ...prev };
        if (oldStatus === "UNREAD") updatedStats.unread--;
        if (oldStatus === "READ") updatedStats.read--;
        if (oldStatus === "ARCHIVED") updatedStats.archived--;

        if (newStatus === "UNREAD") updatedStats.unread++;
        if (newStatus === "READ") updatedStats.read++;
        if (newStatus === "ARCHIVED") updatedStats.archived++;

        return updatedStats;
      });
    } catch (err: any) {
      toast.error(err.message || "Failed to update record.");
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message permanently?")) {
      return;
    }

    setActionId(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete message.");
      }

      toast.success("Message deleted successfully.");
      setContacts((prev) => prev.filter((c) => c.id !== id));
      if (selectedContact && selectedContact.id === id) {
        setSelectedContact(null);
      }

      // Decrement stats
      setStats((prev) => {
        const original = contacts.find((c) => c.id === id);
        if (!original) return prev;
        const status = original.status;

        const updatedStats = { ...prev, total: prev.total - 1 };
        if (status === "UNREAD") updatedStats.unread--;
        if (status === "READ") updatedStats.read--;
        if (status === "ARCHIVED") updatedStats.archived--;

        return updatedStats;
      });
    } catch (err: any) {
      toast.error(err.message || "Failed to delete message.");
    } finally {
      setActionId(null);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Logged out successfully.");
      router.push("/admin/login");
      router.refresh();
    } catch (err: any) {
      toast.error("Logout failed.");
    }
  };

  const handleViewMessage = (contact: ContactMessage) => {
    setSelectedContact(contact);
    if (contact.status === "UNREAD") {
      handleUpdateStatus(contact.id, "READ");
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <Toaster position="top-right" />

      {/* Header section */}
      <header className="mx-auto max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/60 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and respond to enquiries submitted via your portfolio.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchContacts}
            disabled={loading}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted/80 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-destructive/10 text-destructive border border-transparent px-3 text-sm font-medium hover:bg-destructive/20 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8">
        {/* Statistics Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <div className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">
              Total Messages
            </div>
            <div className="text-3xl font-extrabold mt-2 text-foreground">{stats.total}</div>
          </div>
          {/* Card 2 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm border-l-amber-500/50">
            <div className="text-xs font-semibold text-amber-500 tracking-wider uppercase">
              Unread
            </div>
            <div className="text-3xl font-extrabold mt-2 text-amber-500">{stats.unread}</div>
          </div>
          {/* Card 3 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm border-l-emerald-500/50">
            <div className="text-xs font-semibold text-emerald-500 tracking-wider uppercase">
              Read
            </div>
            <div className="text-3xl font-extrabold mt-2 text-emerald-500">{stats.read}</div>
          </div>
          {/* Card 4 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm border-l-zinc-500/50">
            <div className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">
              Archived
            </div>
            <div className="text-3xl font-extrabold mt-2 text-muted-foreground">{stats.archived}</div>
          </div>
        </section>

        {/* Filters and List */}
        <section className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          {/* Filters Bar */}
          <div className="p-4 sm:p-5 border-b border-border flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/10">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search messages..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Dropdown status filter */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="h-4.5 w-4.5 text-muted-foreground shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-9 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-indigo-500 w-full sm:w-auto cursor-pointer"
              >
                <option value="">All Statuses</option>
                <option value="UNREAD">Unread Only</option>
                <option value="READ">Read Only</option>
                <option value="ARCHIVED">Archived Only</option>
              </select>
            </div>
          </div>

          {/* Table / List Container */}
          <div className="overflow-x-auto">
            {loading && contacts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-indigo-500 mb-3" />
                <p className="text-sm font-mono">Loading enquiries database...</p>
              </div>
            ) : contacts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <Inbox className="h-12 w-12 text-muted-foreground/40 mb-3" />
                <p className="text-sm font-medium">No contact messages found.</p>
                <p className="text-xs text-muted-foreground/80 mt-1">
                  Try adjusting your search queries or status filters.
                </p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/20 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    <th className="py-4 px-6">Sender</th>
                    <th className="py-4 px-6">Subject</th>
                    <th className="py-4 px-6">Date</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {contacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className={`hover:bg-muted/10 transition-colors cursor-pointer ${
                        contact.status === "UNREAD" ? "bg-indigo-500/[0.02] font-semibold" : ""
                      }`}
                      onClick={() => handleViewMessage(contact)}
                    >
                      {/* Sender details */}
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="text-foreground font-medium">{contact.name}</span>
                          <span className="text-xs text-muted-foreground">{contact.email}</span>
                        </div>
                      </td>

                      {/* Subject */}
                      <td className="py-4 px-6 max-w-xs truncate">
                        <div className="flex flex-col">
                          <span className="text-foreground truncate">{contact.subject}</span>
                          <span className="text-xs text-muted-foreground truncate font-normal">
                            {contact.message}
                          </span>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-6 text-sm text-muted-foreground font-mono">
                        {new Date(contact.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            contact.status === "UNREAD"
                              ? "bg-amber-500/10 text-amber-500"
                              : contact.status === "READ"
                              ? "bg-emerald-500/10 text-emerald-500"
                              : "bg-zinc-500/10 text-zinc-500"
                          }`}
                        >
                          {contact.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end items-center gap-1.5">
                          {contact.status === "UNREAD" && (
                            <button
                              onClick={() => handleUpdateStatus(contact.id, "READ")}
                              disabled={actionId === contact.id}
                              className="p-1 rounded hover:bg-muted text-emerald-500 disabled:opacity-50"
                              title="Mark as read"
                            >
                              <CheckCircle className="h-4.5 w-4.5" />
                            </button>
                          )}
                          {contact.status !== "ARCHIVED" && (
                            <button
                              onClick={() => handleUpdateStatus(contact.id, "ARCHIVED")}
                              disabled={actionId === contact.id}
                              className="p-1 rounded hover:bg-muted text-zinc-500 disabled:opacity-50"
                              title="Archive"
                            >
                              <Archive className="h-4.5 w-4.5" />
                            </button>
                          )}
                          {contact.status === "ARCHIVED" && (
                            <button
                              onClick={() => handleUpdateStatus(contact.id, "UNREAD")}
                              disabled={actionId === contact.id}
                              className="p-1 rounded hover:bg-muted text-amber-500 disabled:opacity-50"
                              title="Mark as unread"
                            >
                              <Inbox className="h-4.5 w-4.5" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(contact.id)}
                            disabled={actionId === contact.id}
                            className="p-1 rounded hover:bg-muted text-destructive disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination Footer */}
          {pagination.pages > 1 && (
            <div className="p-4 border-t border-border flex items-center justify-between gap-4 bg-muted/5">
              <span className="text-xs text-muted-foreground">
                Showing page <strong className="text-foreground">{pagination.page}</strong> of{" "}
                <strong className="text-foreground">{pagination.pages}</strong> ({pagination.total}{" "}
                total)
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={pagination.page <= 1 || loading}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => setCurrentPage((p) => Math.min(pagination.pages, p + 1))}
                  disabled={pagination.page >= pagination.pages || loading}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Message Drawer Modal */}
        {selectedContact && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-xl flex flex-col gap-6 relative animate-in zoom-in-95 duration-200">
              {/* Modal header details */}
              <div className="flex items-start justify-between gap-6 border-b border-border/60 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-500">
                      ENQUIRY
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">IP: {selectedContact.ipAddress}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{selectedContact.subject}</h3>
                </div>
                <button
                  onClick={() => setSelectedContact(null)}
                  className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                >
                  Close (Esc)
                </button>
              </div>

              {/* Sender summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-muted/20 rounded-xl p-4 text-sm border border-border/30">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-indigo-500 shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground font-medium">From Name</div>
                    <div className="font-semibold text-foreground">{selectedContact.name}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-indigo-500 shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground font-medium">Email Address</div>
                    <a
                      href={`mailto:${selectedContact.email}`}
                      className="font-semibold text-foreground hover:text-indigo-500 transition-colors"
                    >
                      {selectedContact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 col-span-1 sm:col-span-2">
                  <Calendar className="h-5 w-5 text-indigo-500 shrink-0" />
                  <div>
                    <div className="text-xs text-muted-foreground font-medium">Submitted Date</div>
                    <div className="font-semibold text-foreground font-mono">
                      {new Date(selectedContact.createdAt).toLocaleString(undefined, {
                        dateStyle: "full",
                        timeStyle: "medium",
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Message content */}
              <div className="flex flex-col gap-2">
                <div className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">
                  Message Content
                </div>
                <div className="rounded-xl border border-border bg-background p-4 min-h-[120px] max-h-[250px] overflow-y-auto">
                  <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
                    {selectedContact.message}
                  </p>
                </div>
              </div>

              {/* Modal Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4 mt-2">
                <div className="flex gap-2">
                  {selectedContact.status !== "ARCHIVED" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateStatus(selectedContact.id, "ARCHIVED")}
                    >
                      <Archive className="h-4 w-4" />
                      Archive
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateStatus(selectedContact.id, "UNREAD")}
                    >
                      <Inbox className="h-4 w-4" />
                      Move to Inbox
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(selectedContact.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>

                <a
                  href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                  className="inline-flex"
                >
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                    <CornerUpLeft className="h-4 w-4" />
                    Reply via Email
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
