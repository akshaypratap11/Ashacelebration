"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { StatusBadge, type RequestStatus } from "@/components/admin/StatusBadge";
import { useStaff } from "@/lib/auth/StaffContext";
import { Can } from "@/components/admin/Can";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  ArrowLeft,
  Phone,
  Mail,
  Calendar,
  Clock,
  Users,
  Building2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Send,
  Loader2,
  Shield,
  FileText,
  History,
  DollarSign,
  UserCheck,
  IndianRupee,
  Plus,
  Edit3,
  CreditCard,
} from "lucide-react";

interface RequestDetail {
  id: string;
  ref: string;
  kind: "marriage_lawn" | "party_lawn" | "hotel";
  name: string;
  phone: string;
  email: string | null;
  status: RequestStatus;
  event_type: string | null;
  event_date: string | null;
  slot: string | null;
  date_flexible: boolean;
  guests: number | null;
  check_in: string | null;
  check_out: string | null;
  adults: number | null;
  children: number | null;
  rooms_count?: number | null;
  rooms?: number | null;
  room_type_slug: string | null;
  addons: string[] | null;
  message: string | null;
  assigned_to: string | null;
  public_note: string | null;
  advance_paid?: number | null;
  total_deal_amount?: number | null;
  created_at: string;
  updated_at: string;
}

interface PaymentRecord {
  id: string;
  amount: number;
  payment_method: string;
  payment_type: string;
  notes: string | null;
  created_at: string;
  profiles?: { full_name: string } | null;
}

interface RequestNote {
  id: string;
  note: string;
  created_at: string;
  author_id: string;
  profiles?: { full_name: string; role: string } | null;
}

interface ActivityItem {
  id: string;
  action: string;
  meta: any;
  created_at: string;
}

interface StaffOption {
  id: string;
  full_name: string;
  role: string;
}

function formatDateNice(dateStr: string | null | undefined): string {
  if (!dateStr) return "तारीख तय नहीं (Flexible)";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1;
      const day = parseInt(parts[2]);
      const d = new Date(year, month, day);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
    return dateStr;
  } catch {
    return dateStr;
  }
}

export default function RequestDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const { profile } = useStaff();

  const [request, setRequest] = useState<RequestDetail | null>(null);
  const [notes, setNotes] = useState<RequestNote[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [staffList, setStaffList] = useState<StaffOption[]>([]);
  const [loading, setLoading] = useState(true);

  // Note form state
  const [newNote, setNewNote] = useState("");
  const [submittingNote, setSubmittingNote] = useState(false);

  // Status transition state
  const [transitioningStatus, setTransitioningStatus] = useState(false);
  const [statusError, setStatusError] = useState("");

  // Confirmation modal state
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmDealAmount, setConfirmDealAmount] = useState("");
  const [advanceAmount, setAdvanceAmount] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState("");

  // Payment Tracking states
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [paymentType, setPaymentType] = useState("installment");
  const [paymentNote, setPaymentNote] = useState("");
  const [savingPayment, setSavingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  // Deal amount edit modal states
  const [editDealModalOpen, setEditDealModalOpen] = useState(false);
  const [editTotalDeal, setEditTotalDeal] = useState("");
  const [editAdvancePaid, setEditAdvancePaid] = useState("");
  const [savingDeal, setSavingDeal] = useState(false);
  const [editDealError, setEditDealError] = useState("");

  // Edit Function Date & Slot modal states
  const [editDateModalOpen, setEditDateModalOpen] = useState(false);
  const [editEventDate, setEditEventDate] = useState("");
  const [editSlot, setEditSlot] = useState("night");
  const [editEventType, setEditEventType] = useState("");
  const [editCheckIn, setEditCheckIn] = useState("");
  const [editCheckOut, setEditCheckOut] = useState("");
  const [savingDate, setSavingDate] = useState(false);
  const [editDateError, setEditDateError] = useState("");

  const supabase = createClient();

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Fetch request details
      const { data: reqData, error: reqErr } = await supabase
        .from("booking_requests")
        .select("*")
        .eq("id", id)
        .single();

      if (reqErr || !reqData) {
        throw new Error("Request not found");
      }
      setRequest(reqData as RequestDetail);
      setEditTotalDeal(String(reqData.total_deal_amount || ""));
      setEditAdvancePaid(String(reqData.advance_paid || ""));
      setEditEventDate(reqData.event_date || "");
      setEditSlot(reqData.slot || "night");
      setEditEventType(reqData.event_type || "");
      setEditCheckIn(reqData.check_in || "");
      setEditCheckOut(reqData.check_out || "");

      // 1.5. Fetch payments ledger
      const { data: payData } = await supabase
        .from("booking_payments")
        .select("id, amount, payment_method, payment_type, notes, created_at, profiles:recorded_by (full_name)")
        .eq("request_id", id)
        .order("created_at", { ascending: false });
      if (payData) setPayments(payData as any);

      // 2. Fetch notes
      const { data: noteData } = await supabase
        .from("request_notes")
        .select("id, note, created_at, author_id, profiles:author_id (full_name, role)")
        .eq("request_id", id)
        .order("created_at", { ascending: true });
      if (noteData) setNotes(noteData as any);

      // 3. Fetch activity log
      const { data: actData } = await supabase
        .from("activity_log")
        .select("id, action, meta, created_at")
        .eq("request_id", id)
        .order("created_at", { ascending: false });
      if (actData) setActivities(actData as any);

      // 4. Fetch staff list for assignment
      const { data: staffData } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("active", true);
      if (staffData) setStaffList(staffData as StaffOption[]);
    } catch (err) {
      console.error("Failed to load request details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Handle direct status transition (except 'confirmed')
  const handleStatusChange = async (nextStatus: RequestStatus) => {
    if (nextStatus === "confirmed") {
      setConfirmDealAmount(request?.total_deal_amount ? String(request.total_deal_amount) : "");
      setAdvanceAmount(request?.advance_paid ? String(request.advance_paid) : "");
      setConfirmModalOpen(true);
      return;
    }

    setTransitioningStatus(true);
    setStatusError("");

    try {
      const { error } = await supabase
        .from("booking_requests")
        .update({ status: nextStatus })
        .eq("id", id);

      if (error) {
        setStatusError(error.message);
      } else {
        await loadData();
      }
    } catch (err: any) {
      setStatusError(err.message || "Failed to update status.");
    } finally {
      setTransitioningStatus(false);
    }
  };

  // Handle confirmation via confirm_request RPC
  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const dealVal = parseFloat(confirmDealAmount);
    if (isNaN(dealVal) || dealVal <= 0) {
      setConfirmError("कृपया कुल तय राशि (Total Deal Amount) दर्ज करें।");
      return;
    }

    setConfirming(true);
    setConfirmError("");

    try {
      // 1. Confirm slot in database
      const { error: rpcErr } = await supabase.rpc("confirm_request", {
        p_id: id,
      });

      if (rpcErr) {
        setConfirmError(
          rpcErr.message === "date_already_booked"
            ? "⚠️ यह तारीख पहले से किसी अन्य बुकिंग के लिए आरक्षित (Confirmed) है! एक ही तारीख पर दो बुकिंग कन्फर्म नहीं हो सकतीं।"
            : rpcErr.message
        );
        setConfirming(false);
        return;
      }

      // 2. Set total_deal_amount and advance_paid on booking_requests
      const advVal = parseFloat(advanceAmount) || 0;
      await supabase
        .from("booking_requests")
        .update({
          total_deal_amount: dealVal,
          advance_paid: advVal,
        })
        .eq("id", id);

      // 3. If initial advance amount was entered (> 0), record it into booking_payments
      if (advVal > 0) {
        await supabase.from("booking_payments").insert({
          request_id: id,
          amount: advVal,
          payment_method: "Advance Token",
          payment_type: "advance",
          notes: "Initial advance on confirmation",
          recorded_by: profile?.id || null,
        });
      }

      await supabase.from("request_notes").insert({
        request_id: id,
        author_id: profile?.id || null,
        note: `🎉 बुकिंग कन्फर्म हुई! कुल तय राशि = ₹${dealVal.toLocaleString("en-IN")}${
          advVal > 0 ? ` | अग्रिम प्राप्त = ₹${advVal.toLocaleString("en-IN")}` : ""
        } | बकाया राशि = ₹${Math.max(0, dealVal - advVal).toLocaleString("en-IN")}`,
      });

      setConfirmModalOpen(false);
      setConfirmDealAmount("");
      setAdvanceAmount("");
      await loadData();
    } catch (err: any) {
      setConfirmError(err.message || "Failed to confirm request.");
    } finally {
      setConfirming(false);
    }
  };

  // Add an installment / advance payment
  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountVal = parseFloat(paymentAmount);
    if (isNaN(amountVal) || amountVal <= 0) {
      setPaymentError("कृपया मान्य राशि (Valid Amount) दर्ज करें।");
      return;
    }

    setSavingPayment(true);
    setPaymentError("");

    try {
      // 1. Insert into booking_payments
      const { error: insErr } = await supabase.from("booking_payments").insert({
        request_id: id,
        amount: amountVal,
        payment_method: paymentMethod,
        payment_type: paymentType,
        notes: paymentNote.trim() || null,
        recorded_by: profile?.id || null,
      });

      if (insErr) throw insErr;

      // 2. Update advance_paid on booking_requests
      const currentAdvance = Number(request?.advance_paid || 0);
      const newAdvance = currentAdvance + amountVal;
      const { error: updErr } = await supabase
        .from("booking_requests")
        .update({ advance_paid: newAdvance })
        .eq("id", id);

      if (updErr) throw updErr;

      // 3. Add to notes
      await supabase.from("request_notes").insert({
        request_id: id,
        author_id: profile?.id || null,
        note: `💰 नया भुगतान प्राप्त: ₹${amountVal.toLocaleString("en-IN")} via ${paymentMethod} (${paymentType === "advance" ? "अग्रिम" : paymentType === "installment" ? "किश्त" : "फाइनल"})${paymentNote ? ` - "${paymentNote}"` : ""}`,
      });

      setPaymentAmount("");
      setPaymentNote("");
      setPaymentModalOpen(false);
      await loadData();
    } catch (err: any) {
      setPaymentError(err.message || "Failed to save payment.");
    } finally {
      setSavingPayment(false);
    }
  };

  // Direct edit of Deal & Advance amounts
  const handleUpdateDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    const dealVal = parseFloat(editTotalDeal) || 0;
    const advVal = parseFloat(editAdvancePaid) || 0;

    setSavingDeal(true);
    setEditDealError("");

    try {
      const { error: updErr } = await supabase
        .from("booking_requests")
        .update({
          total_deal_amount: dealVal,
          advance_paid: advVal,
        })
        .eq("id", id);

      if (updErr) throw updErr;

      await supabase.from("request_notes").insert({
        request_id: id,
        author_id: profile?.id || null,
        note: `📝 राशि विवरण अपडेट: कुल तय राशि = ₹${dealVal.toLocaleString("en-IN")}, कुल अग्रिम = ₹${advVal.toLocaleString("en-IN")}`,
      });

      setEditDealModalOpen(false);
      await loadData();
    } catch (err: any) {
      setEditDealError(err.message || "Failed to update deal amounts.");
    } finally {
      setSavingDeal(false);
    }
  };

  // Direct edit of Function Date & Slot
  const handleUpdateEventDate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingDate(true);
    setEditDateError("");

    try {
      const updates: Record<string, any> = {};
      if (isHotel) {
        if (!editCheckIn || !editCheckOut) {
          setEditDateError("कृपया चेक-इन और चेक-आउट दोनों तारीखें चुनें।");
          setSavingDate(false);
          return;
        }
        updates.check_in = editCheckIn;
        updates.check_out = editCheckOut;
      } else {
        if (!editEventDate) {
          setEditDateError("कृपया आयोजन (फंक्शन) की तारीख चुनें।");
          setSavingDate(false);
          return;
        }
        updates.event_date = editEventDate;
        updates.slot = editSlot;
        updates.date_flexible = false;
        if (editEventType.trim()) {
          updates.event_type = editEventType.trim();
        }
      }

      const { error: updErr } = await supabase
        .from("booking_requests")
        .update(updates)
        .eq("id", id);

      if (updErr) throw updErr;

      await supabase.from("request_notes").insert({
        request_id: id,
        author_id: profile?.id || null,
        note: `📅 फंक्शन तारीख अपडेट की गई: ${
          isHotel
            ? `${editCheckIn} से ${editCheckOut}`
            : `${editEventDate} (${editSlot === "day" ? "Day Slot / प्रातः" : editSlot === "night" ? "Night Slot / सांध्य" : "Full Day"})`
        }${editEventType ? ` | अवसर: ${editEventType}` : ""}`,
      });

      setEditDateModalOpen(false);
      await loadData();
    } catch (err: any) {
      setEditDateError(err.message || "Failed to update function date.");
    } finally {
      setSavingDate(false);
    }
  };

  // Add an internal note
  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim() || !profile) return;

    setSubmittingNote(true);
    try {
      const { error } = await supabase.from("request_notes").insert({
        request_id: id,
        author_id: profile.id,
        note: newNote.trim(),
      });

      if (!error) {
        setNewNote("");
        const { data: noteData } = await supabase
          .from("request_notes")
          .select("id, note, created_at, author_id, profiles:author_id (full_name, role)")
          .eq("request_id", id)
          .order("created_at", { ascending: true });
        if (noteData) setNotes(noteData as any);
      }
    } catch (err) {
      console.error("Failed to add note:", err);
    } finally {
      setSubmittingNote(false);
    }
  };

  // Assign staff
  const handleAssignStaff = async (staffId: string) => {
    try {
      const { error } = await supabase
        .from("booking_requests")
        .update({ assigned_to: staffId || null })
        .eq("id", id);

      if (!error) {
        setRequest((prev) => (prev ? { ...prev, assigned_to: staffId || null } : null));
      }
    } catch (err) {
      console.error("Error assigning staff:", err);
    }
  };

  if (loading || !request) {
    return (
      <div className="py-20 text-center text-xs text-ink/60">
        Loading booking request details...
      </div>
    );
  }

  const isHotel = request.kind === "hotel";
  const whatsappMsg = `Namaste ${request.name}, Asha Celebration se baat ho rahi hai regarding your booking request (${request.ref}).`;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/10">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="grid h-9 w-9 place-items-center rounded-xl border border-black/10 bg-white hover:bg-black/5 text-ink transition"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xl sm:text-2xl font-bold text-[#3e0c16]">
                {request.ref}
              </span>
              <StatusBadge status={request.status} />
            </div>
            <p className="text-xs text-ink/60 mt-0.5">
              Created on {new Date(request.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
            </p>
          </div>
        </div>

        {/* Quick Contacts */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:${request.phone}`}
            className="rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-black/5 flex items-center gap-1.5 transition"
          >
            <Phone className="h-3.5 w-3.5 text-[#3e0c16]" />
            <span>Call</span>
          </a>

          <a
            href={`https://wa.me/91${request.phone}?text=${encodeURIComponent(whatsappMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 flex items-center gap-1.5 transition"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" size={16} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {statusError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <span>{statusError}</span>
        </div>
      )}

      {/* HIGH-VISIBILITY FUNCTION / EVENT DATE BANNER */}
      <div className="rounded-2xl border-2 border-[#b8893b]/45 bg-gradient-to-r from-[#FAF5EC] via-white to-[#FAF5EC] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#3e0c16] text-[#b8893b] shadow-xs">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#b8893b] block">
              {isHotel ? "कमरा आरक्षण अवधि (Stay Booking Period)" : "फंक्शन / आयोजन की तारीख (Event / Function Date)"}
            </span>
            <div className="flex flex-wrap items-baseline gap-2.5 mt-0.5">
              <span className="font-serif text-xl sm:text-2xl font-bold text-[#3e0c16]">
                {isHotel
                  ? `${formatDateNice(request.check_in)} → ${formatDateNice(request.check_out)}`
                  : request.event_date
                  ? formatDateNice(request.event_date)
                  : "तारीख अभी तय नहीं (Flexible)"}
              </span>
              {!isHotel && request.slot && (
                <span className="rounded-full bg-[#3e0c16]/10 border border-[#3e0c16]/20 px-3 py-0.5 text-xs font-semibold text-[#3e0c16]">
                  {request.slot === "day"
                    ? "☀️ Day Slot (प्रातः)"
                    : request.slot === "night"
                    ? "🌙 Night Slot (सांध्य)"
                    : "⭐ Full Day (24 घंटे)"}
                </span>
              )}
              {!isHotel && request.date_flexible && (
                <span className="rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                  ⚠️ Flexible (तय नहीं)
                </span>
              )}
            </div>
            <p className="text-xs text-ink/70 mt-1 flex items-center gap-2">
              <span className="capitalize font-medium text-ink">
                {isHotel ? "होटल व गेस्ट रूम" : `आयोजन: ${request.event_type || "उत्सव"}`}
              </span>
              <span>•</span>
              <span>
                {isHotel
                  ? `${request.rooms_count || request.rooms || 1} Rooms | ${request.adults || 1} Adults`
                  : `अनुमानित मेहमान: ${request.guests || "—"}`}
              </span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setEditDateModalOpen(true)}
          className="rounded-xl border border-[#b8893b]/60 bg-white px-4 py-2 text-xs font-bold text-[#3e0c16] hover:bg-[#FAF5EC] flex items-center gap-1.5 transition shadow-xs"
        >
          <Edit3 className="h-4 w-4 text-[#b8893b]" />
          <span>तारीख व स्लॉट बदलें (Change Date)</span>
        </button>
      </div>

      {/* Grid: Main Details (8 cols) + Actions & Notes (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Client & Booking Overview Bento */}
          <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-6">
            <h3 className="font-serif text-lg font-semibold text-ink border-b border-black/10 pb-3">
              Request Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/60 block mb-1">
                  Client Name
                </span>
                <p className="text-sm font-semibold text-ink">{request.name}</p>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/60 block mb-1">
                  Mobile Number
                </span>
                <p className="text-sm font-semibold text-ink">{request.phone}</p>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/60 block mb-1">
                  Email Address
                </span>
                <p className="text-sm font-medium text-ink">
                  {request.email || <span className="text-ink/40 italic">Not provided</span>}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/60 block mb-1">
                  Venue Space
                </span>
                <p className="text-sm font-semibold text-ink capitalize">
                  {request.kind.replace("_", " ")}
                </p>
              </div>
            </div>

            {/* Event or Stay Specifics */}
            <div className="rounded-xl border border-black/10 bg-[#FAF5EC] p-4 text-xs space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b8893b] block">
                {isHotel ? "Stay Itinerary" : "Celebration Schedule"}
              </span>

              {isHotel ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <span className="text-ink/60 block text-[11px]">Check-In</span>
                    <span className="font-semibold text-ink">{request.check_in || "TBD"}</span>
                  </div>
                  <div>
                    <span className="text-ink/60 block text-[11px]">Check-Out</span>
                    <span className="font-semibold text-ink">{request.check_out || "TBD"}</span>
                  </div>
                  <div>
                    <span className="text-ink/60 block text-[11px]">Rooms</span>
                    <span className="font-semibold text-ink">{request.rooms_count || request.rooms || 1}</span>
                  </div>
                  <div>
                    <span className="text-ink/60 block text-[11px]">Guests</span>
                    <span className="font-semibold text-ink">
                      {request.adults || 1} Adults, {request.children || 0} Kids
                    </span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <span className="text-ink/60 block text-[11px]">Event Date</span>
                    <span className="font-bold text-[#3e0c16] text-sm">
                      {formatDateNice(request.event_date)}
                    </span>
                  </div>
                  <div>
                    <span className="text-ink/60 block text-[11px]">Slot</span>
                    <span className="font-semibold text-ink capitalize">
                      {request.slot?.replace("_", " ") || "Full Day"}
                    </span>
                  </div>
                  <div>
                    <span className="text-ink/60 block text-[11px]">Event Type</span>
                    <span className="font-semibold text-ink">{request.event_type || "Celebration"}</span>
                  </div>
                  <div>
                    <span className="text-ink/60 block text-[11px]">Expected Guests</span>
                    <span className="font-semibold text-ink">{request.guests || "—"}</span>
                  </div>
                </div>
              )}

              {/* Addons if any */}
              {request.addons && request.addons.length > 0 && (
                <div className="pt-2 border-t border-black/10">
                  <span className="text-ink/60 text-[11px] block mb-1">Requested Add-ons:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {request.addons.map((a, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-white border border-black/10 px-2 py-0.5 text-[11px] font-medium text-ink"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Client Notes / Message */}
              {request.message && (
                <div className="pt-2 border-t border-black/10">
                  <span className="text-ink/60 text-[11px] block mb-1">Client Message:</span>
                  <p className="text-xs text-ink/80 bg-white p-2.5 rounded-lg border border-black/10 italic">
                    &ldquo;{request.message}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ADVANCE & PAYMENT LEDGER CARD */}
          <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <IndianRupee className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    अग्रिम व भुगतान खाता (Advance & Payments)
                  </h3>
                  <p className="text-[11px] text-ink/60">
                    ग्राहकों से प्राप्त अग्रिम, किश्तें और बकाया राशि का प्रबंधन
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditDealModalOpen(true)}
                  className="rounded-xl border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-black/5 flex items-center gap-1.5 transition"
                >
                  <Edit3 className="h-3.5 w-3.5 text-ink/60" />
                  <span>राशि बदलें / Edit Deal</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(true)}
                  className="rounded-xl bg-[#3e0c16] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#5B1220] flex items-center gap-1.5 transition shadow-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>+ नया पेमेंट जोड़ें (Add Payment)</span>
                </button>
              </div>
            </div>

            {/* Financial Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-black/10 bg-[#FAF5EC]/60 p-3.5 space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/60 block">
                  कुल तय राशि (Total Deal)
                </span>
                <span className="font-mono text-lg font-bold text-ink block">
                  ₹{Number(request.total_deal_amount || 0).toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-ink/50 block">
                  {request.total_deal_amount ? "सहमति अनुसार तय राशि" : "तय राशि दर्ज नहीं की गई"}
                </span>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 block">
                  कुल प्राप्त अग्रिम (Advance Received)
                </span>
                <span className="font-mono text-lg font-bold text-emerald-900 block">
                  ₹{Number(request.advance_paid || 0).toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-emerald-700/80 block">
                  {payments.length} किश्त/भुगतान दर्ज
                </span>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-900 block">
                  शेष बकाया राशि (Balance Pending)
                </span>
                <span className="font-mono text-lg font-bold text-amber-950 block">
                  ₹{Math.max(0, Number(request.total_deal_amount || 0) - Number(request.advance_paid || 0)).toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-amber-800/80 block">
                  {Number(request.total_deal_amount || 0) > 0 && Number(request.advance_paid || 0) >= Number(request.total_deal_amount || 0)
                    ? "✓ पूर्ण भुगतान प्राप्त"
                    : "आयोजन से पूर्व देय"}
                </span>
              </div>
            </div>

            {/* Payments List */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs text-ink/75 font-semibold uppercase tracking-wider px-1">
                <span>भुगतान विवरण (Payment History)</span>
                <span className="text-[11px] font-normal text-ink/50">{payments.length} प्रविष्टियां</span>
              </div>

              {payments.length === 0 ? (
                <div className="rounded-xl border border-dashed border-black/15 p-4 text-center text-xs text-ink/60">
                  अभी तक कोई अग्रिम या किश्त दर्ज नहीं हुई है।
                  <button
                    onClick={() => setPaymentModalOpen(true)}
                    className="ml-2 font-semibold text-[#3e0c16] underline hover:text-[#5B1220]"
                  >
                    यहाँ से पहली किश्त दर्ज करें
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-black/5 rounded-xl border border-black/10 overflow-hidden bg-white">
                  {payments.map((p) => (
                    <div key={p.id} className="p-3 flex items-center justify-between text-xs hover:bg-[#FAF5EC]/40 transition">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-emerald-800 text-sm">
                            ₹{Number(p.amount).toLocaleString("en-IN")}
                          </span>
                          <span className="rounded bg-black/5 px-2 py-0.5 text-[10px] font-semibold uppercase text-ink/70">
                            {p.payment_method}
                          </span>
                          <span className="text-[11px] text-ink/50 capitalize">
                            ({p.payment_type.replace("_", " ")})
                          </span>
                        </div>
                        {p.notes && (
                          <p className="text-[11px] text-ink/75 italic">
                            &ldquo;{p.notes}&rdquo;
                          </p>
                        )}
                      </div>
                      <div className="text-right text-[11px] text-ink/50">
                        <div>
                          {new Date(p.created_at).toLocaleString("en-IN", {
                            timeZone: "Asia/Kolkata",
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </div>
                        <div className="text-[10px] text-ink/40">
                          by {p.profiles?.full_name || "Staff"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Internal Notes Thread */}
          <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-ink border-b border-black/10 pb-3 flex items-center justify-between">
              <span>Internal Staff Notes ({notes.length})</span>
              <FileText className="h-4 w-4 text-[#b8893b]" />
            </h3>

            {/* Notes List */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {notes.length === 0 ? (
                <p className="text-xs text-ink/50 italic py-2">
                  No internal notes yet. Add updates or call summaries below.
                </p>
              ) : (
                notes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-black/10 bg-[#FAF5EC]/60 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px] text-ink/60 font-medium">
                      <span>{n.profiles?.full_name || "Staff Member"}</span>
                      <span>
                        {new Date(n.created_at).toLocaleString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-ink leading-relaxed">{n.note}</p>
                  </div>
                ))
              )}
            </div>

            {/* Note Input */}
            <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Write a staff note (e.g. Call completed, customer requested site visit on Friday)..."
                className="flex-1 rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs outline-none focus:border-[#3e0c16]"
              />
              <button
                type="submit"
                disabled={submittingNote || !newNote.trim()}
                className="rounded-xl bg-[#3e0c16] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5B1220] disabled:opacity-40 flex items-center gap-1.5"
              >
                {submittingNote ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>Add Note</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Workflow Actions & Audit (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Status State Machine Controls */}
          <div className="rounded-2xl border border-black/10 bg-white p-5 space-y-4">
            <h4 className="font-serif text-base font-semibold text-ink border-b border-black/10 pb-2">
              Update Status Workflow
            </h4>

            <div className="space-y-2 text-xs">
              {/* Action buttons based on status transitions */}
              {request.status === "new" && (
                <button
                  onClick={() => handleStatusChange("contacted")}
                  disabled={transitioningStatus}
                  className="w-full rounded-xl border border-amber-300 bg-amber-50 py-2.5 font-semibold text-amber-900 hover:bg-amber-100 transition"
                >
                  Mark as Contacted
                </button>
              )}

              {["new", "contacted"].includes(request.status) && (
                <button
                  onClick={() => handleStatusChange("visit_scheduled")}
                  disabled={transitioningStatus}
                  className="w-full rounded-xl border border-purple-300 bg-purple-50 py-2.5 font-semibold text-purple-900 hover:bg-purple-100 transition"
                >
                  Schedule Site Visit
                </button>
              )}

              {["contacted", "visit_scheduled"].includes(request.status) && (
                <button
                  onClick={() => handleStatusChange("quoted")}
                  disabled={transitioningStatus}
                  className="w-full rounded-xl border border-indigo-300 bg-indigo-50 py-2.5 font-semibold text-indigo-900 hover:bg-indigo-100 transition"
                >
                  Mark Quotation Sent
                </button>
              )}

              {/* Confirm Booking Button (Only for Manager/Owner) */}
              {request.status !== "confirmed" && request.status !== "completed" && (
                <Can role="manager">
                  <button
                    onClick={() => setConfirmModalOpen(true)}
                    className="w-full rounded-xl bg-emerald-700 py-2.5 font-semibold text-white hover:bg-emerald-800 transition flex items-center justify-center gap-1.5 shadow-none"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Confirm Booking (Lock Slot)</span>
                  </button>
                </Can>
              )}

              {request.status === "confirmed" && (
                <button
                  onClick={() => handleStatusChange("completed")}
                  disabled={transitioningStatus}
                  className="w-full rounded-xl bg-slate-800 py-2.5 font-semibold text-white hover:bg-slate-900 transition"
                >
                  Mark Event Completed
                </button>
              )}

              {/* Decline or Cancel Option */}
              {["new", "contacted", "visit_scheduled", "quoted"].includes(request.status) && (
                <button
                  onClick={() => handleStatusChange("declined")}
                  disabled={transitioningStatus}
                  className="w-full rounded-xl border border-black/10 bg-white py-2 font-medium text-ink/70 hover:bg-black/5 transition"
                >
                  Decline Request
                </button>
              )}

              {request.status === "confirmed" && (
                <Can role="manager">
                  <button
                    onClick={() => handleStatusChange("cancelled")}
                    disabled={transitioningStatus}
                    className="w-full rounded-xl border border-rose-300 bg-rose-50 py-2 font-medium text-rose-800 hover:bg-rose-100 transition"
                  >
                    Cancel Booking
                  </button>
                </Can>
              )}
            </div>
          </div>

          {/* Staff Assignment Card */}
          <div className="rounded-2xl border border-black/10 bg-white p-5 space-y-3">
            <h4 className="font-serif text-base font-semibold text-ink border-b border-black/10 pb-2 flex items-center justify-between">
              <span>Assigned Staff</span>
              <UserCheck className="h-4 w-4 text-[#b8893b]" />
            </h4>

            <select
              value={request.assigned_to || ""}
              onChange={(e) => handleAssignStaff(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-white p-2.5 text-xs font-medium outline-none focus:border-[#3e0c16]"
            >
              <option value="">Unassigned</option>
              {staffList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.full_name} ({s.role})
                </option>
              ))}
            </select>
          </div>

          {/* Activity Audit Log */}
          <div className="rounded-2xl border border-black/10 bg-white p-5 space-y-3">
            <h4 className="font-serif text-base font-semibold text-ink border-b border-black/10 pb-2 flex items-center justify-between">
              <span>Activity History</span>
              <History className="h-4 w-4 text-ink/40" />
            </h4>

            <div className="space-y-2.5 text-xs max-h-56 overflow-y-auto pr-1">
              {activities.length === 0 ? (
                <p className="text-[11px] text-ink/50 italic">No activity entries recorded.</p>
              ) : (
                activities.map((act) => (
                  <div key={act.id} className="border-l-2 border-[#b8893b] pl-2.5 py-0.5 space-y-0.5">
                    <span className="font-semibold text-ink capitalize block text-[11px]">
                      {act.action.replace("_", " ")}
                    </span>
                    <span className="text-[10px] text-ink/50">
                      {new Date(act.created_at).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRM BOOKING MODAL */}
      {confirmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Confirm Booking ({request.ref})
              </h3>
              <button
                onClick={() => setConfirmModalOpen(false)}
                className="text-ink/60 hover:text-ink text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-ink/70">
              Confirming this request will lock the calendar slot and write to the blocked dates ledger.
            </p>

            {confirmError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{confirmError}</span>
              </div>
            )}

            <form onSubmit={handleConfirmBooking} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  कुल तय राशि / Total Deal Amount (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 150000 (ग्राहक से अंतिम तय हुई कुल राशि)"
                  value={confirmDealAmount}
                  onChange={(e) => setConfirmDealAmount(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] font-mono text-sm"
                />
                <span className="text-[10px] text-ink/50 mt-1 block">
                  फंक्शन के लिए ग्राहक से तय किया गया कुल बजट / किराया
                </span>
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  टोकन अग्रिम राशि / Advance Received (₹) [वैकल्पिक / Optional]
                </label>
                <input
                  type="number"
                  placeholder="e.g. 25000 (यदि अभी कोई टोकन मिला हो)"
                  value={advanceAmount}
                  onChange={(e) => setAdvanceAmount(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] font-mono text-sm"
                />
                <span className="text-[10px] text-ink/50 mt-1 block">
                  नोट: बाद में कभी भी ग्राहक द्वारा दी गई अगली किश्तें प्रोफाइल में जोड़ सकते हैं।
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setConfirmModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 font-medium text-ink hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={confirming}
                  className="rounded-xl bg-emerald-700 px-5 py-2 font-semibold text-white hover:bg-emerald-800 flex items-center gap-1.5 disabled:opacity-50"
                >
                  {confirming ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>बुकिंग कन्फर्म व लॉक करें</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD PAYMENT / INSTALLMENT MODAL */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                  <CreditCard className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-ink">
                  नया भुगतान / किश्त दर्ज करें
                </h3>
              </div>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="text-ink/60 hover:text-ink text-sm"
              >
                ✕
              </button>
            </div>

            {paymentError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{paymentError}</span>
              </div>
            )}

            <form onSubmit={handleAddPayment} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  भुगतान राशि (Amount in ₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 20000"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] font-mono text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                    भुगतान माध्यम (Method)
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] bg-white"
                  >
                    <option value="Cash">Cash (नकद)</option>
                    <option value="UPI">UPI / GPay / PhonePe</option>
                    <option value="Bank Transfer">Bank Transfer / NEFT</option>
                    <option value="Cheque">Cheque (चेक)</option>
                    <option value="Other">Other (अन्य)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                    भुगतान प्रकार (Type)
                  </label>
                  <select
                    value={paymentType}
                    onChange={(e) => setPaymentType(e.target.value)}
                    className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] bg-white"
                  >
                    <option value="advance">Advance (अग्रिम)</option>
                    <option value="installment">2nd/3rd Installment (किश्त)</option>
                    <option value="final_payment">Final Settlement (फाइनल)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  रसीद / विवरण नोट (Optional Note)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Received by Ali / UTR #12345"
                  value={paymentNote}
                  onChange={(e) => setPaymentNote(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 font-medium text-ink hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPayment}
                  className="rounded-xl bg-emerald-700 px-5 py-2 font-semibold text-white hover:bg-emerald-800 flex items-center gap-1.5 disabled:opacity-50"
                >
                  {savingPayment ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>पेमेंट सेव करें (Save Payment)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT TOTAL DEAL & ADVANCE MODAL */}
      {editDealModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-50 text-amber-700">
                  <Edit3 className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-ink">
                  तय राशि व अग्रिम अपडेट करें
                </h3>
              </div>
              <button
                onClick={() => setEditDealModalOpen(false)}
                className="text-ink/60 hover:text-ink text-sm"
              >
                ✕
              </button>
            </div>

            {editDealError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{editDealError}</span>
              </div>
            )}

            <form onSubmit={handleUpdateDeal} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  कुल तय राशि (Total Agreed Deal ₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 150000"
                  value={editTotalDeal}
                  onChange={(e) => setEditTotalDeal(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] font-mono text-sm"
                />
                <span className="text-[10px] text-ink/50 mt-1 block">
                  ग्राहकों से अंतिम बातचीत में तय हुआ पूरा बजट / किराया।
                </span>
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  कुल प्राप्त अग्रिम (Total Advance Received ₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 50000"
                  value={editAdvancePaid}
                  onChange={(e) => setEditAdvancePaid(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] font-mono text-sm"
                />
                <span className="text-[10px] text-ink/50 mt-1 block">
                  सीधे कुल अग्रिम राशि में संशोधन करें।
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setEditDealModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 font-medium text-ink hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDeal}
                  className="rounded-xl bg-[#3e0c16] px-5 py-2 font-semibold text-white hover:bg-[#5B1220] flex items-center gap-1.5 disabled:opacity-50"
                >
                  {savingDeal ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>अपडेट करें (Save Changes)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT FUNCTION DATE & SLOT MODAL */}
      {editDateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#3e0c16]/10 text-[#3e0c16]">
                  <Calendar className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-ink">
                  {isHotel ? "आरक्षण तारीख बदलें" : "फंक्शन तारीख व स्लॉट बदलें"}
                </h3>
              </div>
              <button
                onClick={() => setEditDateModalOpen(false)}
                className="text-ink/60 hover:text-ink text-sm"
              >
                ✕
              </button>
            </div>

            {editDateError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{editDateError}</span>
              </div>
            )}

            <form onSubmit={handleUpdateEventDate} className="space-y-3 text-xs">
              {isHotel ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                      Check-In Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={editCheckIn}
                      onChange={(e) => setEditCheckIn(e.target.value)}
                      className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                      Check-Out Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={editCheckOut}
                      onChange={(e) => setEditCheckOut(e.target.value)}
                      className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] text-xs font-mono"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                      फंक्शन / आयोजन की तारीख (Event Date) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={editEventDate}
                      onChange={(e) => setEditEventDate(e.target.value)}
                      className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                      समय स्लॉट (Time Slot) <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editSlot}
                      onChange={(e) => setEditSlot(e.target.value)}
                      className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16] bg-white text-xs"
                    >
                      <option value="night">🌙 Night Slot (सांध्य - 6:00 PM से देर रात)</option>
                      <option value="day">☀️ Day Slot (प्रातः - 9:00 AM से 4:00 PM)</option>
                      <option value="full_day">⭐ Full Day (पूरा दिन - 24 घंटे)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                      आयोजन का प्रकार (Occasion / Event Type)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Wedding, Reception, Engagement, Birthday"
                      value={editEventType}
                      onChange={(e) => setEditEventType(e.target.value)}
                      className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setEditDateModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 font-medium text-ink hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDate}
                  className="rounded-xl bg-[#3e0c16] px-5 py-2 font-semibold text-white hover:bg-[#5B1220] flex items-center gap-1.5 disabled:opacity-50"
                >
                  {savingDate ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>तारीख सेव करें (Save Date)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
