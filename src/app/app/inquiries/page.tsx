"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app/AppShell";
import {
  INQUIRY_STATUSES,
  INQUIRY_TYPES,
  type InquiryStatusValue,
} from "@/lib/inquiries";
import {
  Inbox,
  Search,
  RefreshCw,
  Mail,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

interface InquiryActivityItem {
  id: string;
  actorEmail: string | null;
  action: string;
  details: string | null;
  createdAt: string;
}

interface InquiryRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  company: string | null;
  phone: string | null;
  country: string | null;
  inquiryType: string;
  subject: string;
  message: string;
  status: InquiryStatusValue;
  internalNotes: string | null;
  source: string;
  notificationStatus: string;
  notificationAttempts: number;
  notificationLastError: string | null;
  notificationSentAt: string | null;
  visitorAckStatus: string;
  createdAt: string;
  updatedAt: string;
  activities?: InquiryActivityItem[];
}

interface InquirySummary {
  total: number;
  new: number;
  reviewing: number;
  contacted: number;
  qualified: number;
  converted: number;
  closed: number;
  spam: number;
}

const STATUS_BADGE: Record<InquiryStatusValue, string> = {
  NEW: "border-[#8E1B22] bg-[#8E1B22]/10 text-[#8E1B22]",
  REVIEWING: "border-[#C5963E] bg-[#C5963E]/15 text-[#342722]",
  CONTACTED: "border-[#242424] bg-[#F5F5F5] text-[#242424]",
  QUALIFIED: "border-[#166534] bg-[#DCFCE7] text-[#166534]",
  CONVERTED: "border-[#15803D] bg-[#15803D] text-[#FFFFFF]",
  CLOSED: "border-[#777777] bg-[#F5F5F5] text-[#555555]",
  SPAM: "border-[#991B1B] bg-[#FEE2E2] text-[#991B1B]",
};

export default function InquiriesAdminPage() {
  const [summary, setSummary] = useState<InquirySummary>({
    total: 0,
    new: 0,
    reviewing: 0,
    contacted: 0,
    qualified: 0,
    converted: 0,
    closed: 0,
    spam: 0,
  });
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [authStatus, setAuthStatus] = useState<200 | 401 | 403>(200);
  const [errorMsg, setErrorMsg] = useState("");

  // Filters
  const [searchQ, setSearchQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Selected detail drawer
  const [selected, setSelected] = useState<InquiryRecord | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editStatus, setEditStatus] = useState<InquiryStatusValue>("NEW");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [actionFeedback, setActionFeedback] = useState("");

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const params = new URLSearchParams();
      if (searchQ.trim()) params.set("q", searchQ.trim());
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (typeFilter !== "ALL") params.set("inquiryType", typeFilter);
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);

      const res = await fetch(`/api/v1/inquiries?${params.toString()}`);
      if (res.status === 401) {
        setAuthStatus(401);
        setLoading(false);
        return;
      }
      if (res.status === 403) {
        setAuthStatus(403);
        setLoading(false);
        return;
      }

      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        summary?: InquirySummary;
        inquiries?: InquiryRecord[];
      };

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to load inquiries.");
        setLoading(false);
        return;
      }

      setAuthStatus(200);
      if (data.summary) setSummary(data.summary);
      setInquiries(data.inquiries ?? []);
    } catch {
      setErrorMsg("Network error while loading inquiries.");
    } finally {
      setLoading(false);
    }
  }, [searchQ, statusFilter, typeFilter, fromDate, toDate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchInquiries();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchInquiries]);

  const openDetail = async (id: string) => {
    setDetailLoading(true);
    setActionFeedback("");
    try {
      const res = await fetch(`/api/v1/inquiries/${id}`);
      const data = (await res.json()) as {
        success?: boolean;
        inquiry?: InquiryRecord;
      };
      if (res.ok && data.success && data.inquiry) {
        setSelected(data.inquiry);
        setEditStatus(data.inquiry.status);
        setEditNotes(data.inquiry.internalNotes ?? "");
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const handleSaveDetail = async () => {
    if (!selected || saving) return;
    setSaving(true);
    setActionFeedback("");
    try {
      const res = await fetch(`/api/v1/inquiries/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          internalNotes: editNotes,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        inquiry?: InquiryRecord;
      };
      if (res.ok && data.success && data.inquiry) {
        setSelected(data.inquiry);
        setActionFeedback("Inquiry updated.");
        void fetchInquiries();
      } else {
        setActionFeedback(data.error || "Update failed.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleRetryNotification = async () => {
    if (!selected || retrying) return;
    setRetrying(true);
    setActionFeedback("");
    try {
      const res = await fetch(
        `/api/v1/inquiries/${selected.id}/retry-notification`,
        { method: "POST" }
      );
      const data = (await res.json()) as {
        message?: string;
        inquiry?: InquiryRecord;
      };
      if (data.inquiry) {
        setSelected(data.inquiry);
      }
      setActionFeedback(data.message || "Notification retry attempted.");
    } finally {
      setRetrying(false);
    }
  };

  if (authStatus === 401) {
    return (
      <AppShell>
        <div className="max-w-xl mx-auto mt-12 border-2 border-[#242424] bg-[#FFFFFF] p-8">
          <h1 className="font-hand-heading text-2xl font-bold text-[#242424]">
            Administrator Sign-In Required
          </h1>
          <p className="mt-2 font-hand-body text-base text-[#555555]">
            Please sign in to access THEKOLLI Technologies inquiry records.
          </p>
          <Link
            href="/app/login"
            className="mt-5 inline-block border-2 border-[#242424] bg-[#242424] px-5 py-2.5 text-sm font-bold text-[#FFFFFF]"
          >
            Go to Sign In
          </Link>
        </div>
      </AppShell>
    );
  }

  if (authStatus === 403) {
    return (
      <AppShell>
        <div className="max-w-xl mx-auto mt-12 border-2 border-[#991B1B] bg-[#FEF2F2] p-8">
          <h1 className="font-hand-heading text-2xl font-bold text-[#991B1B]">
            Access Restricted
          </h1>
          <p className="mt-2 font-hand-body text-base text-[#555555]">
            Administrator privileges (OWNER, ADMIN, or SUPER_ADMIN) are required to view or manage customer inquiries.
          </p>
        </div>
      </AppShell>
    );
  }

  const statCards = [
    { label: "Total Inquiries", value: summary.total },
    { label: "New", value: summary.new },
    { label: "Under Review", value: summary.reviewing },
    { label: "Qualified", value: summary.qualified },
    { label: "Converted", value: summary.converted },
    { label: "Closed", value: summary.closed },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9D9D9] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Inbox className="h-5 w-5 text-[#8E1B22]" />
              <h1 className="font-hand-heading text-3xl font-bold text-[#242424]">
                Inquiries &amp; Lead Management
              </h1>
            </div>
            <p className="mt-1 font-hand-draft text-xs text-[#777777]">
              Review website inquiries, update qualification status, and track email notifications.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void fetchInquiries()}
            className="inline-flex items-center gap-2 border border-[#242424] bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#242424] hover:bg-[#F5F5F5] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh</span>
          </button>
        </div>

        {/* Summary Overview */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-4"
            >
              <span className="font-hand-draft text-[11px] uppercase tracking-wider text-[#777777]">
                {card.label}
              </span>
              <p className="mt-1 font-hand-heading text-3xl font-bold text-[#242424]">
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 gap-3 border border-[#D9D9D9] bg-[#FCFCFC] p-4 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#777777]" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search ID, name, email, company, subject..."
              aria-label="Search inquiries"
              className="w-full border border-[#D9D9D9] bg-[#FFFFFF] py-2 pr-3 pl-9 text-sm text-[#242424] focus:border-[#242424] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#242424]"
            >
              <option value="ALL">All Statuses</option>
              {INQUIRY_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filter by inquiry type"
              className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#242424]"
            >
              <option value="ALL">All Types</option>
              {INQUIRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              aria-label="From date"
              className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#242424]"
            />
          </div>

          <div className="md:col-span-2">
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              aria-label="To date"
              className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#242424]"
            />
          </div>
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 border border-[#991B1B] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Table (Desktop) / Cards (Mobile) */}
        {loading ? (
          <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center text-sm text-[#777777]">
            Loading inquiries...
          </div>
        ) : inquiries.length === 0 ? (
          <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center">
            <p className="font-hand-heading text-xl font-bold text-[#242424]">
              No inquiries found
            </p>
            <p className="mt-1 text-sm text-[#777777]">
              Submitted inquiries from `/contact` will appear here automatically.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto border border-[#D9D9D9] bg-[#FFFFFF] lg:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#D9D9D9] bg-[#FCFCFC] font-hand-draft text-xs uppercase text-[#777777]">
                  <tr>
                    <th className="px-4 py-3">Inquiry ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Company</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Inquiry Type</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Submitted</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEEEEE]">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-[#FAFAFA]">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-[#8E1B22]">
                        {inq.referenceCode}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#242424]">
                        {inq.fullName}
                      </td>
                      <td className="px-4 py-3 text-[#555555]">
                        {inq.company || "—"}
                      </td>
                      <td className="px-4 py-3 text-[#555555]">{inq.email}</td>
                      <td className="px-4 py-3 text-[#555555]">
                        {inq.inquiryType}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block border px-2 py-0.5 text-[11px] font-bold ${
                            STATUS_BADGE[inq.status]
                          }`}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#777777]">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => void openDetail(inq.id)}
                          className="border border-[#242424] px-3 py-1 text-xs font-bold text-[#242424] hover:bg-[#242424] hover:text-[#FFFFFF] cursor-pointer"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 lg:hidden">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="border border-[#D9D9D9] bg-[#FFFFFF] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#8E1B22]">
                      {inq.referenceCode}
                    </span>
                    <span
                      className={`border px-2 py-0.5 text-[11px] font-bold ${
                        STATUS_BADGE[inq.status]
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <p className="font-hand-heading text-lg font-bold text-[#242424]">
                    {inq.fullName}
                  </p>
                  <p className="text-xs text-[#555555]">
                    {inq.email} {inq.company ? `· ${inq.company}` : ""}
                  </p>
                  <p className="text-xs text-[#777777]">{inq.inquiryType}</p>
                  <button
                    type="button"
                    onClick={() => void openDetail(inq.id)}
                    className="mt-2 w-full border border-[#242424] py-2 text-xs font-bold text-[#242424]"
                  >
                    Inspect Details
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Detail Slide-Over */}
      {(selected || detailLoading) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Inquiry Details"
          className="fixed inset-0 z-50 flex justify-end bg-[#242424]/40"
        >
          <div className="h-full w-full max-w-xl overflow-y-auto border-l border-[#242424] bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9D9D9] pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-[#8E1B22]">
                  {selected?.referenceCode ?? "Loading..."}
                </span>
                <h2 className="font-hand-heading text-2xl font-bold text-[#242424]">
                  {selected?.subject ?? ""}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="border border-[#D9D9D9] p-2 text-[#242424] hover:border-[#242424] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {detailLoading || !selected ? (
              <p className="py-10 text-sm text-[#777777]">Loading inquiry...</p>
            ) : (
              <div className="mt-6 space-y-6">
                {/* Metadata */}
                <dl className="grid grid-cols-1 gap-3 border border-[#D9D9D9] bg-[#FCFCFC] p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#777777]">Full Name</dt>
                    <dd className="font-medium text-[#242424]">{selected.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#777777]">Business Email</dt>
                    <dd className="font-medium text-[#242424]">{selected.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#777777]">Company</dt>
                    <dd>{selected.company || "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#777777]">Phone / Country</dt>
                    <dd>
                      {[selected.phone, selected.country].filter(Boolean).join(" · ") || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#777777]">Inquiry Type</dt>
                    <dd>{selected.inquiryType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#777777]">Submitted</dt>
                    <dd>{new Date(selected.createdAt).toLocaleString()}</dd>
                  </div>
                </dl>

                {/* Message */}
                <div>
                  <h3 className="font-hand-draft text-xs uppercase text-[#777777]">
                    Message
                  </h3>
                  <div className="mt-2 whitespace-pre-wrap border border-[#D9D9D9] bg-[#FAFAFA] p-4 text-sm leading-relaxed text-[#242424]">
                    {selected.message}
                  </div>
                </div>

                {/* Email Notification Status & Safe Retry */}
                <div className="border border-[#D9D9D9] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#242424]">
                      <Mail className="h-4 w-4 text-[#8E1B22]" />
                      <span>
                        Internal Email: {selected.notificationStatus} (Attempts:{" "}
                        {selected.notificationAttempts})
                      </span>
                    </div>
                    {selected.notificationStatus !== "SENT" && (
                      <button
                        type="button"
                        disabled={retrying}
                        onClick={() => void handleRetryNotification()}
                        className="border border-[#242424] bg-[#242424] px-3 py-1 text-xs font-bold text-[#FFFFFF] disabled:opacity-50 cursor-pointer"
                      >
                        {retrying ? "Retrying..." : "Retry Notification"}
                      </button>
                    )}
                  </div>
                  {selected.notificationLastError && (
                    <p className="mt-2 text-xs text-[#991B1B]">
                      Last error: {selected.notificationLastError}
                    </p>
                  )}
                </div>

                {/* Status & Internal Notes */}
                <div className="space-y-4 border-t border-[#D9D9D9] pt-4">
                  <div>
                    <label
                      htmlFor="detail-status"
                      className="block font-hand-draft text-xs uppercase text-[#777777]"
                    >
                      Status
                    </label>
                    <select
                      id="detail-status"
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(e.target.value as InquiryStatusValue)
                      }
                      className="mt-1 w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm"
                    >
                      {INQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="detail-notes"
                      className="block font-hand-draft text-xs uppercase text-[#777777]"
                    >
                      Internal Notes (Private)
                    </label>
                    <textarea
                      id="detail-notes"
                      rows={4}
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Add private review notes..."
                      className="mt-1 w-full border border-[#D9D9D9] bg-[#FFFFFF] p-3 text-sm"
                    />
                  </div>

                  {actionFeedback && (
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{actionFeedback}</span>
                    </p>
                  )}

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSaveDetail()}
                    className="w-full border-2 border-[#242424] bg-[#242424] py-2.5 text-sm font-bold text-[#FFFFFF] disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? "Saving..." : "Save Status & Notes"}
                  </button>
                </div>

                {/* Activity Timeline */}
                {selected.activities && selected.activities.length > 0 && (
                  <div className="border-t border-[#D9D9D9] pt-4">
                    <h3 className="font-hand-draft text-xs uppercase text-[#777777]">
                      Activity History
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {selected.activities.map((act) => (
                        <li
                          key={act.id}
                          className="border-l-2 border-[#C5963E] pl-3 text-xs"
                        >
                          <p className="font-bold text-[#242424]">{act.action}</p>
                          {act.details && (
                            <p className="text-[#555555]">{act.details}</p>
                          )}
                          <p className="text-[11px] text-[#777777]">
                            {new Date(act.createdAt).toLocaleString()}
                            {act.actorEmail ? ` · ${act.actorEmail}` : ""}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
