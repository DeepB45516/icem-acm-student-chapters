"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Download } from "lucide-react";
import { treasuryVouchers } from "./dashboardData";

export default function ExtraPortalTools({ subTab, session, triggerToast }) {
  // OD Leave Form
  const [leaveName, setLeaveName] = useState("");
  const [leavePrn, setLeavePrn] = useState("");
  const [leaveEvent, setLeaveEvent] = useState("");
  const [leaveDates, setLeaveDates] = useState("");
  const [leavePurpose, setLeavePurpose] = useState("");
  const [submittedLeaves, setSubmittedLeaves] = useState([
    {
      id: "OD-2026-881",
      student: "Student Member",
      prn: "72149821H",
      event: "ACM India Annual Student Summit",
      dates: "Nov 12 – Nov 14, 2026",
      status: "Approved by Faculty Sponsor",
      dateApplied: "Oct 24, 2026",
    },
  ]);

  // Grievances Form
  const [grvCategory, setGrvCategory] = useState("Certificate Correction");
  const [grvSubject, setGrvSubject] = useState("");
  const [grievancesList, setGrievancesList] = useState([
    {
      id: "GRV-2601",
      student: "Aditya Deshmukh",
      prn: "72149882B",
      category: "Certificate Correction",
      subject: "Spelling correction of middle name on Bootcamp Certificate",
      date: "Oct 19, 2026",
      status: "Resolved",
      notes: "Certificate reissued with corrected spelling by Secretary. Digital credential hash updated.",
    },
    {
      id: "GRV-2602",
      student: "Pooja Kulkarni",
      prn: "72149914C",
      category: "Event Registration",
      subject: "Inquiry regarding inter-department team participation for 36-Hr Hackathon",
      date: "Oct 21, 2026",
      status: "Resolved",
      notes: "Permitted. As per Hackathon Rulebook Section 3, teams may include up to 2 students from other engineering branches.",
    },
  ]);

  useEffect(() => {
    setLeaveName(session.name);
    setLeavePrn(session.prn);
  }, [session.name, session.prn]);

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!leaveName || !leaveEvent) return;
    const newSlip = {
      id: `OD-2026-${Math.floor(100 + Math.random() * 900)}`,
      student: leaveName,
      prn: leavePrn || session.prn,
      event: leaveEvent,
      dates: leaveDates || "Nov 2026",
      status: "Under Faculty Review",
      dateApplied: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    setSubmittedLeaves([newSlip, ...submittedLeaves]);
    setLeaveEvent("");
    setLeavePurpose("");
    triggerToast("OD Leave application submitted for faculty endorsement!");
  };

  const handleGrievanceSubmit = (e) => {
    e.preventDefault();
    if (!grvSubject) return;
    const newG = {
      id: `GRV-26${Math.floor(10 + Math.random() * 90)}`,
      student: session.name,
      prn: session.prn,
      category: grvCategory,
      subject: grvSubject,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      status: "Under Review",
      notes: "Ticket assigned to Student Chapter Executive Council Secretariat.",
    };
    setGrievancesList([newG, ...grievancesList]);
    setGrvSubject("");
    triggerToast("Support ticket logged with secretariat!");
  };

  return (
    <>
      {subTab === "constitution" && (
        <div className="portal-panel space-y-4 text-xs sm:text-sm text-slate-700">
          <div className="dash-section-head">
            <div>
              <h2 className="font-black text-[var(--blue)] text-lg">
                ICEM ACM Chapter Constitution &amp; Standing Bylaws
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Approved by Savitribai Phule Pune University (SPPU) Faculty Advisory &amp; ACM Collegiate Guidelines
              </p>
            </div>
            <button
              onClick={() => triggerToast("Constitution PDF downloaded.")}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>

          <div className="grid gap-3 pt-2">
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/70">
              <strong className="text-slate-900 block mb-1">ARTICLE I · NAME &amp; PURPOSE</strong>
              The name of this organization is the ICEM ACM Student Chapter, housed under the Department of Artificial Intelligence &amp; Data Science at Indira College of Engineering and Management (ICEM), Pune (ACM Chapter ID: <code>184920</code>).
            </div>
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/70">
              <strong className="text-slate-900 block mb-1">ARTICLE II · MEMBERSHIP &amp; ACCESSIBILITY</strong>
              Chapter membership is 100% complimentary and open to all enrolled undergraduate students of AI &amp; Data Science without discrimination or dues barrier.
            </div>
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/70">
              <strong className="text-slate-900 block mb-1">ARTICLE III · EXECUTIVE COMMITTEE ELECTIONS</strong>
              Annual democratic elections are held every September under the direct stewardship of the Faculty Sponsor. All registered student members hold voting franchise.
            </div>
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/70">
              <strong className="text-slate-900 block mb-1">ARTICLE IV · FISCAL TRANSPARENCY &amp; DUAL SIGNATORY</strong>
              All chapter budgets, sponsor grants, and hackathon prizes are audited per semester and published transparently with dual signatory verification (Treasurer &amp; Faculty Sponsor).
            </div>
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/70">
              <strong className="text-slate-900 block mb-1">ARTICLE V · EXECUTIVE PORTFOLIOS &amp; DUTIES</strong>
              Portfolio holders (Chair, Vice Chair, Secretary, Webmaster, Treasurer, Membership Chair) are held accountable to regular GBM presentations and open secretariat minutes.
            </div>
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/70">
              <strong className="text-slate-900 block mb-1">ARTICLE VI · AMENDMENTS &amp; DISSOLUTION</strong>
              Amendments require a two-thirds majority in the General Body meeting with final assent from the Department HOD. In dissolution, all assets revert to the AI &amp; DS department.
            </div>
          </div>
        </div>
      )}

      {subTab === "treasury" && (
        <div className="portal-panel space-y-4">
          <div className="dash-section-head">
            <div>
              <h2 className="font-black text-[var(--blue)] text-lg">Chapter Treasury &amp; Expense Ledger</h2>
              <p className="text-xs text-slate-500">Audited semester accounting and verified dual-signatory receipts</p>
            </div>
            <button
              onClick={() => triggerToast("Ledger CSV exported.")}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100">
              <span className="text-[11px] font-bold text-slate-600 uppercase">Allocated Budget</span>
              <p className="text-xl font-black text-[var(--blue)] mt-1">₹1,50,000</p>
              <span className="text-[10px] text-slate-500">Institutional Grant</span>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <span className="text-[11px] font-bold text-slate-600 uppercase">Disbursed &amp; Cleared</span>
              <p className="text-xl font-black text-emerald-800 mt-1">₹1,18,450</p>
              <span className="text-[10px] text-slate-500">Audited Vouchers</span>
            </div>
            <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-100">
              <span className="text-[11px] font-bold text-slate-600 uppercase">Reserve Balance</span>
              <p className="text-xl font-black text-purple-900 mt-1">₹31,550</p>
              <span className="text-[10px] text-slate-500">Available for Q4</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold text-slate-600 uppercase">Audit Rating</span>
              <p className="text-xl font-black text-slate-800 mt-1">100%</p>
              <span className="text-[10px] text-emerald-600 font-bold">Dual-Signatory</span>
            </div>
          </div>

          {/* Vouchers Table */}
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-xs text-left text-slate-700">
              <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-y border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Voucher Ref</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Vendor</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Approver</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {treasuryVouchers.map((vch) => (
                  <tr key={vch.id} className="hover:bg-slate-50/80">
                    <td className="py-2.5 px-3 font-mono font-bold text-[var(--blue)]">{vch.ref}</td>
                    <td className="py-2.5 px-3 text-slate-500">{vch.date}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{vch.desc}</td>
                    <td className="py-2.5 px-3 text-slate-600">{vch.vendor}</td>
                    <td className="py-2.5 px-3 font-bold text-[var(--blue)]">₹{vch.amount.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-slate-500">{vch.approver}</td>
                    <td className="py-2.5 px-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        {vch.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <strong>Auditing Statement:</strong> All funds were audited by the ICEM Finance Secretariat on October 2026. Zero student registration fees are charged for general chapter activities.
          </div>
        </div>
      )}

      {subTab === "leave" && (
        <div className="space-y-6">
          <div className="portal-panel space-y-4">
            <div className="dash-section-head">
              <h2 className="font-black text-[var(--blue)] text-lg">On-Duty (OD) Leave Application</h2>
              <p className="text-xs text-slate-500">Apply for academic attendance leave for attending authorized ACM hackathons &amp; conferences</p>
            </div>

            <form onSubmit={handleApplyLeave} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Student Full Name *</label>
                  <input
                    type="text"
                    required
                    value={leaveName}
                    onChange={(e) => setLeaveName(e.target.value)}
                    placeholder="e.g. Deep Biswas"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003c84]/20 focus:border-[#003c84]"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Student PRN *</label>
                  <input
                    type="text"
                    required
                    value={leavePrn}
                    onChange={(e) => setLeavePrn(e.target.value)}
                    placeholder="e.g. 72149821H"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono focus:outline-none focus:ring-2 focus:ring-[#003c84]/20 focus:border-[#003c84]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Event / Competition Name *</label>
                  <input
                    type="text"
                    required
                    value={leaveEvent}
                    onChange={(e) => setLeaveEvent(e.target.value)}
                    placeholder="e.g. 36-Hr Annual AI Hackathon"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003c84]/20 focus:border-[#003c84]"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Dates of Absence *</label>
                  <input
                    type="text"
                    required
                    value={leaveDates}
                    onChange={(e) => setLeaveDates(e.target.value)}
                    placeholder="e.g. Oct 24 – Oct 25, 2026"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003c84]/20 focus:border-[#003c84]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Academic Justification / Team Details</label>
                <textarea
                  rows={2}
                  value={leavePurpose}
                  onChange={(e) => setLeavePurpose(e.target.value)}
                  placeholder="State your role (participant/lead) and team registration ID..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003c84]/20 focus:border-[#003c84]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-[var(--blue)] hover:bg-[var(--blue-hover)] text-white rounded-lg text-xs font-bold transition cursor-pointer"
              >
                Submit OD Leave Request →
              </button>
            </form>

            {/* Submitted Slips */}
            <div className="pt-3 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 mb-2">My Submitted OD Slips</h4>
              <div className="space-y-2">
                {submittedLeaves.map((sl) => (
                  <div key={sl.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900">{sl.event}</span>
                      <p className="text-[11px] text-slate-500">Slip ID: <code>{sl.id}</code> • Dates: {sl.dates} • Applied: {sl.dateApplied}</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {sl.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grievance Desk */}
          <div className="portal-panel space-y-4">
            <div className="dash-section-head">
              <h2 className="font-black text-[var(--blue)] text-lg">Student Grievances &amp; Resolution Desk</h2>
              <p className="text-xs text-slate-500">Report certificate discrepancies, event queries, or chapter suggestions</p>
            </div>

            <form onSubmit={handleGrievanceSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category *</label>
                  <select
                    value={grvCategory}
                    onChange={(e) => setGrvCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Certificate Correction">Certificate Correction</option>
                    <option value="Event Registration">Event Registration Query</option>
                    <option value="Lab / GPU Access">Lab / GPU Node Access</option>
                    <option value="General Council Support">General Council Support</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Subject / Specific Issue *</label>
                  <input
                    type="text"
                    required
                    value={grvSubject}
                    onChange={(e) => setGrvSubject(e.target.value)}
                    placeholder="Briefly describe the support needed..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003c84]/20 focus:border-[#003c84]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-4 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 rounded-lg text-xs font-bold transition cursor-pointer"
              >
                Log Grievance Ticket →
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 mb-2">Public Grievance Redressal Log</h4>
              <div className="space-y-2">
                {grievancesList.map((g) => (
                  <div key={g.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[var(--blue)]">{g.id} · {g.category}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">{g.status}</span>
                    </div>
                    <p className="font-semibold text-slate-900">{g.subject}</p>
                    <p className="text-[11px] text-slate-500">Student: {g.student} ({g.prn}) • Date: {g.date}</p>
                    {g.notes && (
                      <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                        <span>{g.notes}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
