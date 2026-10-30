import React, { useState } from 'react';
import { QrCode, ShieldCheck, CheckCircle2, X, Copy, Clock, MapPin, Truck } from 'lucide-react';

export default function RecipientQRModal({ request, onClose, onVerified }) {
  const [copied, setCopied] = useState(false);

  if (!request) return null;

  const token = `FB-QR-${request.id}-${request.listing_id || 'item'}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=FF5722&bgcolor=FFFFFF&margin=10&data=${encodeURIComponent(
    JSON.stringify({
      req_id: request.id,
      food: request.food_title,
      donor: request.donor_name,
      servings: request.requested_servings,
      recipient: request.recipient_name,
      token: token
    })
  )}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-zinc-200 shadow-2xl relative text-center">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-zinc-700 rounded-lg hover:bg-zinc-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF5722] border border-orange-200 flex items-center justify-center mx-auto mb-3">
          <QrCode className="w-6 h-6" />
        </div>

        <h3 className="font-display font-extrabold text-xl text-zinc-900">
          Pickup Handshake QR
        </h3>

        <p className="text-zinc-500 text-xs mt-1">
          Present this QR code to the donor kitchen staff upon vehicle arrival
        </p>

        {/* QR Code Frame */}
        <div className="my-5 p-3 rounded-2xl bg-zinc-50 border border-zinc-200 inline-block shadow-inner">
          <img
            src={qrUrl}
            alt="Pickup QR Code"
            className="w-48 h-48 rounded-xl object-contain mx-auto"
          />
        </div>

        {/* Token string */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-100 text-[11px] text-zinc-700 font-mono mb-4">
          <span className="truncate">{token}</span>
          <button
            onClick={handleCopy}
            className="ml-2 px-2 py-0.5 rounded bg-white text-zinc-800 text-[10px] font-bold border border-zinc-200 hover:bg-zinc-50"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        {/* Summary Details */}
        <div className="text-left text-xs bg-orange-50/60 p-3 rounded-xl border border-orange-100 space-y-1 text-zinc-700 mb-5">
          <div><strong className="text-zinc-900">Food Batch:</strong> {request.food_title}</div>
          <div><strong className="text-zinc-900">Claimed:</strong> {request.requested_servings} Servings</div>
          <div><strong className="text-zinc-900">Donor:</strong> {request.donor_name}</div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl font-bold text-xs"
        >
          Close QR Code
        </button>

      </div>
    </div>
  );
}
