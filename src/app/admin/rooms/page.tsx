import React from "react";
import { prisma } from "@/lib/prisma";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { formatMoneyPaise } from "@/lib/ist-date";
import { BedDouble } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminRoomsPage() {
  const rooms: Array<{
    id: string;
    roomNumber: string;
    nameEn: string;
    floor: number;
    maxGuests: number;
    pricePerNightPaise: number;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Badge variant="gold" className="mb-1">
            Boutique Hotel
          </Badge>
          <h1 className="font-heading text-2xl font-bold text-ink-900">
            Hotel Room Inventory {rooms.length > 0 ? `(${rooms.length} Rooms)` : ""}
          </h1>
          <p className="text-xs text-ink-600">
            On-premises guest suites and accommodations
          </p>
        </div>
      </div>

      {rooms.length === 0 ? (
        <Card className="p-12 text-center bg-white border-[#E9DFCE]">
          <BedDouble className="w-10 h-10 text-gold-600 mx-auto mb-3 opacity-60" />
          <h3 className="font-heading text-lg font-bold text-ink-900">
            No Rooms Added Yet
          </h3>
          <p className="text-xs text-ink-500 max-w-sm mx-auto mt-1">
            Room categories, counts, and tariffs will appear here once verified by the client.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rooms.map((room) => (
            <Card key={room.id} className="p-5 bg-white border-[#E9DFCE] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-extrabold text-lg text-crimson-700">
                  Room {room.roomNumber}
                </span>
                <span className="text-[10px] uppercase font-bold text-forest-700 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                  Active
                </span>
              </div>

              <div>
                <div className="font-heading font-semibold text-sm text-ink-900">
                  {room.nameEn}
                </div>
                <div className="text-[11px] text-ink-500">
                  Floor {room.floor} • Max {room.maxGuests} Guests
                </div>
              </div>

              <div className="pt-2 border-t border-gold-200/60 flex items-center justify-between text-xs">
                <span className="text-ink-600">Tariff:</span>
                <span className="font-bold text-ink-900">
                  {formatMoneyPaise(room.pricePerNightPaise)} / night
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
