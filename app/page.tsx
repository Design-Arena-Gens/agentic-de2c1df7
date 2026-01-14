"use client";

import { useState } from "react";

interface Vehicle {
  id: string;
  model: string;
  year: number;
  cc: number;
  color: string;
  price: number;
  timestamp: string;
}

interface LoanCalculation {
  monthly: number;
  total: number;
}

export default function Home() {
  const [formData, setFormData] = useState({
    model: "",
    year: "",
    cc: "",
    color: "",
    price: "",
  });

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const generateId = () => {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  };

  const calculateLoan = (price: number, months = 60, rate = 0.14): LoanCalculation => {
    const monthlyRate = rate / 12;
    const payment = (price * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    const total = payment * months;
    return { monthly: payment, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newVehicle: Vehicle = {
      id: generateId(),
      model: formData.model,
      year: parseInt(formData.year),
      cc: parseInt(formData.cc),
      color: formData.color,
      price: parseInt(formData.price),
      timestamp: new Date().toLocaleString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).replace(",", ""),
    };

    setVehicle(newVehicle);
    setShowReceipt(true);
    setShowJson(false);
  };

  const handleReset = () => {
    setFormData({
      model: "",
      year: "",
      cc: "",
      color: "",
      price: "",
    });
    setVehicle(null);
    setShowReceipt(false);
    setShowJson(false);
  };

  const loan = vehicle ? calculateLoan(vehicle.price) : null;

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            SKEM MOTORS
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Sylivia Kimani Exclusive Motors - Premium Sales Terminal
          </p>
          <div className="mt-4 inline-block px-4 py-2 bg-green-500/20 border border-green-500 rounded-lg">
            <span className="text-green-400 font-mono text-sm">
              ● SYSTEM ONLINE
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-purple-300 font-mono">
              &gt;&gt;&gt; SALES TERMINAL
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  MODEL
                </label>
                <input
                  type="text"
                  required
                  value={formData.model}
                  onChange={(e) =>
                    setFormData({ ...formData, model: e.target.value })
                  }
                  className="w-full bg-slate-900/50 border border-purple-500/50 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-purple-400 transition"
                  placeholder="e.g., Mercedes S-Class"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  YEAR
                </label>
                <input
                  type="number"
                  required
                  min="1900"
                  max="2030"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  className="w-full bg-slate-900/50 border border-purple-500/50 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-purple-400 transition"
                  placeholder="e.g., 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  CC (Engine Displacement)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.cc}
                  onChange={(e) =>
                    setFormData({ ...formData, cc: e.target.value })
                  }
                  className="w-full bg-slate-900/50 border border-purple-500/50 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-purple-400 transition"
                  placeholder="e.g., 3000"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  COLOR
                </label>
                <input
                  type="text"
                  required
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                  className="w-full bg-slate-900/50 border border-purple-500/50 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-purple-400 transition"
                  placeholder="e.g., Midnight Black"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  PRICE (KSh)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full bg-slate-900/50 border border-purple-500/50 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-purple-400 transition"
                  placeholder="e.g., 5000000"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 font-mono"
                >
                  GENERATE CONTRACT
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition font-mono"
                >
                  RESET
                </button>
              </div>
            </form>
          </div>

          {/* Output Display */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-purple-300 font-mono">
              &gt;&gt;&gt; OUTPUT
            </h2>

            {!showReceipt && (
              <div className="text-center text-gray-500 py-12 font-mono">
                <p>Waiting for input...</p>
                <p className="text-sm mt-2">Fill the form and generate contract</p>
              </div>
            )}

            {showReceipt && vehicle && loan && (
              <div className="space-y-4">
                {/* Receipt */}
                <div className="bg-black/50 rounded-lg p-4 border border-green-500/30">
                  <pre className="text-green-400 font-mono text-xs md:text-sm overflow-x-auto whitespace-pre">
{`██████████████████████████████████████████████████
█      SYLIVIA KIMANI EXCLUSIVE MOTORS (SKEM)    █
██████████████████████████████████████████████████
█ TRANSACTION ID : #${vehicle.id}
█ DATE ISSUED    : ${vehicle.timestamp}
█
█ VEHICLE DETAILS
█ • Model        : ${vehicle.model.toUpperCase()}
█ • Edition      : ${vehicle.year}
█ • Power        : ${vehicle.cc}cc V-Spec
█ • Finish       : ${vehicle.color.toUpperCase()}
█
█ FINANCIAL BREAKDOWN
█ • Cash Price   : Ksh ${vehicle.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
█ • Financing    : Ksh ${loan.monthly.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / month
█ • Term         : 60 Months (14% APR)
█ • Total Cost   : Ksh ${loan.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
██████████████████████████████████████████████████`}
                  </pre>
                </div>

                {/* JSON Toggle */}
                <button
                  onClick={() => setShowJson(!showJson)}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white font-mono py-2 rounded-lg transition text-sm"
                >
                  {showJson ? "HIDE" : "SHOW"} CLOUD DATA
                </button>

                {/* JSON Output */}
                {showJson && (
                  <div className="bg-black/50 rounded-lg p-4 border border-blue-500/30">
                    <p className="text-blue-400 font-mono text-xs mb-2">
                      &gt;&gt;&gt; UPLOADING TO CLOUD DATABASE...
                    </p>
                    <pre className="text-blue-300 font-mono text-xs overflow-x-auto">
{JSON.stringify(
  {
    id: vehicle.id,
    vehicle: vehicle.model,
    value: vehicle.price,
    status: "SOLD",
  },
  null,
  4
)}
                    </pre>
                    <p className="text-green-400 font-mono text-xs mt-2">
                      &gt;&gt;&gt; UPLOAD COMPLETE.
                    </p>
                  </div>
                )}

                {/* Download Button */}
                <button
                  onClick={() => {
                    const receiptText = `
SYLIVIA KIMANI EXCLUSIVE MOTORS (SKEM)
═══════════════════════════════════════

TRANSACTION ID: #${vehicle.id}
DATE ISSUED: ${vehicle.timestamp}

VEHICLE DETAILS
• Model: ${vehicle.model.toUpperCase()}
• Edition: ${vehicle.year}
• Power: ${vehicle.cc}cc V-Spec
• Finish: ${vehicle.color.toUpperCase()}

FINANCIAL BREAKDOWN
• Cash Price: Ksh ${vehicle.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
• Financing: Ksh ${loan.monthly.toLocaleString('en-US', { minimumFractionDigits: 2 })} / month
• Term: 60 Months (14% APR)
• Total Cost: Ksh ${loan.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
`;
                    const blob = new Blob([receiptText], { type: "text/plain" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `SKEM_${vehicle.id}.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-mono py-2 rounded-lg transition text-sm"
                >
                  DOWNLOAD RECEIPT
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm font-mono">
          <p>SKEM Motors © 2024 - Premium Vehicle Sales Platform</p>
        </div>
      </div>
    </main>
  );
}
