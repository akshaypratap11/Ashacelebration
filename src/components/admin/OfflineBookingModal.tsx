"use client";

import React, { useState, useTransition } from "react";
import { Button } from "@/ui/Button";
import { X, Loader2, CheckCircle2 } from "lucide-react";
import { createOfflineBookingAction } from "@/app/actions/admin";
import { rupeesToPaise } from "@/lib/ist-date";

interface OfflineBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OfflineBookingModal({ isOpen, onClose }: OfflineBookingModalProps) {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  // Form states
  const [venueSlug, setVenueSlug] = useState("marriage-lawn");
  const [eventDate, setEventDate] = useState("");
  const [slot, setSlot] = useState<"FULL_DAY" | "MORNING" | "EVENING">("FULL_DAY");
  const [eventType, setEventType] = useState<any>("WEDDING");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [guestCount, setGuestCount] = useState(1000);
  const [totalRupees, setTotalRupees] = useState(180000);
  const [advanceRupees, setAdvanceRupees] = useState(50000);
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    startTransition(async () => {
      try {
        const res = await createOfflineBookingAction({
          venueSlug,
          eventDate,
          slot,
          eventType,
          clientName,
          clientPhone,
          guestCount: Number(guestCount),
          totalAmountPaise: rupeesToPaise(Number(totalRupees)),
          advancePaidPaise: rupeesToPaise(Number(advanceRupees)),
          notes,
        });

        if (res.success) {
          setSuccess(true);
          setTimeout(() => {
            setSuccess(false);
            onClose();
          }, 1500);
        }
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to create offline booking.");
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="bg-[#FAF7F2] w-full max-w-lg rounded-sm border border-gold-300 p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-ink-900">
        <div className="flex items-center justify-between pb-4 border-b border-gold-200">
          <div>
            <h3 className="font-heading text-lg font-bold text-ink-900">
              Record Offline Booking
            </h3>
            <p className="text-xs text-ink-500">
              Staff override for cash, direct UPI, or in-person walk-ins
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-ink-600 hover:text-ink-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="py-12 text-center text-forest-800">
            <CheckCircle2 className="w-12 h-12 text-forest-700 mx-auto mb-2" />
            <h4 className="font-heading text-lg font-bold">Booking Confirmed!</h4>
            <p className="text-xs">Date locked in database. No double bookings possible.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {errorMsg && (
              <div className="p-3 text-xs bg-crimson-50 text-crimson-800 border border-crimson-300 rounded-sm">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Venue Space
                </label>
                <select
                  value={venueSlug}
                  onChange={(e) => {
                    setVenueSlug(e.target.value);
                    setTotalRupees(e.target.value === "marriage-lawn" ? 180000 : 75000);
                  }}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                >
                  <option value="marriage-lawn">Grand Marriage Lawn</option>
                  <option value="party-lawn">Emerald Party Lawn</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Event Date
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Time Slot
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value as any)}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                >
                  <option value="FULL_DAY">Full Day (24 Hrs)</option>
                  <option value="EVENING">Evening Slot</option>
                  <option value="MORNING">Morning Slot</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Occasion
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                >
                  <option value="WEDDING">Wedding</option>
                  <option value="RECEPTION">Reception</option>
                  <option value="SANGEET_MEHENDI">Sangeet / Mehendi</option>
                  <option value="RING_CEREMONY">Ring Ceremony</option>
                  <option value="BIRTHDAY_PARTY">Birthday Party</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Anand Dixit"
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Client Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Guest Count
                </label>
                <input
                  type="number"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Total Deal (₹)
                </label>
                <input
                  type="number"
                  value={totalRupees}
                  onChange={(e) => setTotalRupees(Number(e.target.value))}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1">
                  Advance Paid (₹)
                </label>
                <input
                  type="number"
                  value={advanceRupees}
                  onChange={(e) => setAdvanceRupees(Number(e.target.value))}
                  className="w-full h-9 px-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-700 mb-1">
                Notes / Payment Mode (Cash / Bank Ref)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Received ₹50,000 in cash token. Client requested yellow marigold theme."
                className="w-full p-2 text-xs rounded-sm border border-[#E9DFCE] bg-white font-medium"
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending} variant="gold" size="sm">
                {isPending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                    <span>Locking Date...</span>
                  </>
                ) : (
                  <span>Confirm & Lock Date</span>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
