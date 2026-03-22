"use client";

import { useState, useEffect } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";

const microbialData = [
  { time: "0h", control: 2.0, treated: 2.0 },
  { time: "4h", control: 3.5, treated: 2.4 },
  { time: "8h", control: 5.8, treated: 2.9 },
  { time: "12h", control: 7.2, treated: 3.1 },
  { time: "16h", control: 8.5, treated: 3.2 },
  { time: "20h", control: 9.1, treated: 3.2 },
  { time: "24h", control: 9.4, treated: 3.1 },
];

const aiModelData = [
  { name: "CNN baseline", accuracy: 82, precision: 79, recall: 80 },
  { name: "ResNet-50", accuracy: 91, precision: 88, recall: 92 },
  { name: "YOLOv8", accuracy: 94, precision: 95, recall: 91 },
  { name: "Custom Ens.", accuracy: 97, precision: 96, recall: 98 },
];

const datasetComposition = [
  { subject: "Accuracy", A: 95, fullMark: 100 },
  { subject: "Robustness", A: 85, fullMark: 100 },
  { subject: "Inference Spd", A: 90, fullMark: 100 },
  { subject: "Generalizability", A: 80, fullMark: 100 },
  { subject: "Precision", A: 92, fullMark: 100 },
];

export function ResearchInsights() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <SectionWrapper id="insights" title="Research Insights">
      <div className="grid lg:grid-cols-2 gap-6 2xl:gap-8">
        
        {/* Chart 1: Microbial Growth Curve */}
        <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col hover:border-accent/40 transition-colors">
          <div className="mb-6">
            <h3 className="text-xl font-heading font-bold text-foreground mb-1">Microbial Growth Curve</h3>
            <p className="text-sm text-muted-foreground">Log CFU/mL vs. Time showing inhibition by natural compound.</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={microbialData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorControl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTreated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="control" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorControl)" name="Control Strain" />
                <Area type="monotone" dataKey="treated" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorTreated)" name="Treated Strain" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: AI Model Performance */}
        <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col hover:border-accent/40 transition-colors">
          <div className="mb-6">
            <h3 className="text-xl font-heading font-bold text-foreground mb-1">Microplastic AI Model Metrics</h3>
            <p className="text-sm text-muted-foreground">Performance comparison of various computer vision models.</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aiModelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
                <Bar dataKey="accuracy" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Accuracy" maxBarSize={40} />
                <Bar dataKey="precision" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Precision" maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Skill Synthesis Graph */}
        <div className="col-span-1 lg:col-span-2 glass-card rounded-2xl p-6 md:p-8 flex flex-col hover:border-accent/40 transition-colors">
          <div className="grid md:grid-cols-2 gap-8 items-center h-full">
            <div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-3">Model Robustness Synthesis</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The chosen architecture balances rapid inference speed (needed for edge-device deployment) with high precision in identifying irregularly shaped microplastics against debris backgrounds.
              </p>
              <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
                <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-full border border-accent/20">Data Augmentation</span>
                <span className="text-xs font-medium text-purple-400 bg-purple-400/10 px-3 py-1.5 rounded-full border border-purple-400/20">Edge Deployment</span>
                <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">Validation</span>
              </div>
            </div>
            <div className="h-[300px] w-full flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={datasetComposition}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Custom Ensemble" dataKey="A" stroke="#0ea5e9" strokeWidth={2} fill="#0ea5e9" fillOpacity={0.3} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
}
