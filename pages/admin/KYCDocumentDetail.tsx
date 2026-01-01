
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";

const KYCDocumentDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [aiVerdict, setAiVerdict] = useState<{ status: string, reasoning: string } | null>(null);

  const userData = {
    name: "Johnathan Doe",
    dob: "Apr 12, 1985",
    nationality: "United States",
    address: "123 Maple Ave, Springfield, IL 62704, USA"
  };

  const handleAIScan = async () => {
    setIsScanning(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `You are a professional KYC (Know Your Customer) Compliance Officer.
        Analyze the following user profile data against their uploaded identity documents.
        
        USER PROFILE DATA:
        Full Name: ${userData.name}
        DOB: ${userData.dob}
        Nationality: ${userData.nationality}
        Address: ${userData.address}
        
        DOCUMENTS UPLOADED:
        1. Passport (Primary ID)
        2. Utility Bill (Proof of Address)
        3. Biometric Selfie
        
        TASK:
        1. Verify that the Name and DOB in profile match a valid Passport.
        2. Check if the address matches the provided utility bill.
        3. Confirm biometric match between selfie and ID photo.
        
        Provide your final verdict and detailed reasoning.
        Be strict but fair.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING, description: "Approved, Rejected, or Requires more info" },
              reasoning: { type: Type.STRING, description: "Detailed explanation of the findings" }
            },
            required: ["status", "reasoning"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      setAiVerdict(result);
    } catch (error) {
      console.error("AI Scan failed:", error);
      setAiVerdict({ 
        status: "Error", 
        reasoning: "The AI compliance engine is currently unavailable. Please perform a manual review." 
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="space-y-4">
          <button onClick={() => navigate('/admin/kyc-queue')} className="flex items-center gap-2 text-slate-500 font-bold hover:text-primary transition-all">
             <span className="material-symbols-outlined">arrow_back</span> Back to Queue
          </button>
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Application #USR-{id}93</h1>
            <span className="px-4 py-1.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-xs font-black uppercase tracking-widest">Pending Review</span>
          </div>
          <div className="flex items-center gap-6 text-slate-400 text-sm font-medium">
             <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px]">calendar_today</span> Submitted Oct 24, 2023</span>
             <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px]">schedule</span> 24h remaining</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
           <button 
             onClick={handleAIScan}
             disabled={isScanning}
             className={`px-6 py-2.5 bg-blue-600 text-white rounded-xl font-black shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center gap-2 ${isScanning ? 'animate-pulse' : ''}`}
           >
             <span className="material-symbols-outlined">{isScanning ? 'sync' : 'psychology'}</span>
             {isScanning ? 'AI Scanning...' : 'AI Compliance Check'}
           </button>
           <button className="px-6 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl font-bold hover:bg-rose-100 transition-all">Reject</button>
           <button className="px-8 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">Approve KYC</button>
        </div>
      </div>

      {aiVerdict && (
        <div className={`p-8 rounded-[32px] border-2 animate-in slide-in-from-top-4 duration-500 ${
          aiVerdict.status.toLowerCase().includes('approved') ? 'bg-emerald-50 border-emerald-100' : 
          aiVerdict.status.toLowerCase().includes('requires') ? 'bg-amber-50 border-amber-100' : 'bg-rose-50 border-rose-100'
        }`}>
          <div className="flex items-start gap-6">
            <div className={`size-14 rounded-2xl flex items-center justify-center text-white shrink-0 ${
              aiVerdict.status.toLowerCase().includes('approved') ? 'bg-emerald-500' : 
              aiVerdict.status.toLowerCase().includes('requires') ? 'bg-amber-500' : 'bg-rose-500'
            }`}>
              <span className="material-symbols-outlined text-3xl">psychology</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                AI Compliance Verdict: <span className="uppercase tracking-widest">{aiVerdict.status}</span>
              </h3>
              <p className="text-slate-600 font-medium leading-relaxed">{aiVerdict.reasoning}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
              <h3 className="text-xl font-black text-slate-900 border-b border-slate-50 pb-4">User Summary</h3>
              <div className="space-y-6">
                 <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Full Name</label>
                    <p className="text-base font-bold text-slate-900">{userData.name}</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Date of Birth</label>
                       <p className="text-sm font-bold text-slate-900">{userData.dob}</p>
                    </div>
                    <div>
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Nationality</label>
                       <p className="text-sm font-bold text-slate-900">{userData.nationality}</p>
                    </div>
                 </div>
                 <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Address</label>
                    <p className="text-sm font-medium text-slate-600">{userData.address}</p>
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 rounded-3xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                 <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">shield</span>
                 </div>
                 <h4 className="font-bold text-white uppercase tracking-widest text-xs">Risk Assessment</h4>
              </div>
              <div className="space-y-4">
                 {[
                   { label: 'Global Watchlist', status: 'CLEARED', color: 'text-emerald-500' },
                   { label: 'PEP Screening', status: 'CLEARED', color: 'text-emerald-500' },
                   { label: 'ID Authenticity', status: 'MANUAL REVIEW', color: 'text-amber-500' },
                 ].map(item => (
                   <div key={item.label} className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm font-medium">{item.label}</span>
                      <span className={`${item.color} font-black text-[10px] uppercase tracking-widest`}>{item.status}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
           <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-2xl font-black text-slate-900">Uploaded Documents</h3>
                 <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">3 Files Total</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {[
                   { name: 'Passport Front', type: 'Primary ID', img: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=400', auto: true },
                   { name: 'Utility Bill', type: 'Proof of Address', img: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=400', auto: true },
                   { name: 'Liveness Selfie', type: 'Biometric', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400', auto: false },
                 ].map(doc => (
                   <div key={doc.name} className="group relative bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all">
                      <div className="aspect-[4/3] bg-slate-200 relative">
                         <img src={doc.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={doc.name} />
                         {doc.auto && (
                           <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-lg text-[10px] font-black shadow-lg">TRUSTED</div>
                         )}
                         <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                            <button className="size-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform"><span className="material-symbols-outlined">visibility</span></button>
                         </div>
                      </div>
                      <div className="p-6 flex items-center justify-between">
                         <div>
                            <p className="font-black text-slate-900">{doc.name}</p>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{doc.type}</p>
                         </div>
                         <span className="material-symbols-outlined text-emerald-500 font-bold">verified</span>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default KYCDocumentDetail;
