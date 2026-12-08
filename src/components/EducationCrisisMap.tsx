import React, { useState } from 'react';
import { Users, AlertCircle, PieChart as PieChartIcon } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

type RegionKey = 'pakistan' | 'gb' | 'chitral';

interface PieDatum {
  name: string;
  value: number;
  percentText: string;
  displayValue: string;
  shareLabel: string;
  color: string;
}

interface RegionStat {
  id: RegionKey;
  title: string;
  scopeLabel: string;
  headlineStat: string;
  headlineCaption: string;
  totalChildrenLabel: string;
  totalChildrenValue: string;
  outOfSchoolLabel: string;
  outOfSchoolValue: string;
  summary: string;
  centerMetric: string;
  centerSublabel: string;
  outPercent: number;
  pieData: PieDatum[];
}

const REGION_STATS: RegionStat[] = [
  {
    id: 'pakistan',
    title: 'Pakistan',
    scopeLabel: 'Age Group 5-16',
    headlineStat: '1 in 3',
    headlineCaption: 'school-age children out of school',
    totalChildrenLabel: 'Children aged 5-16',
    totalChildrenValue: '71 Million',
    outOfSchoolLabel: 'Not going to school',
    outOfSchoolValue: '25.3 to 26.2 Million',
    summary:
      'Out of 71 million children aged 5-16 nationwide, 25.3 to 26.2 million are not attending school. Roughly 1 in 3 school-age children remain excluded from classrooms.',
    centerMetric: '36.3%',
    centerSublabel: 'Out of School',
    outPercent: 36.3,
    pieData: [
      {
        name: 'Out of School',
        value: 25.75,
        percentText: '36.3%',
        displayValue: '25.3 to 26.2 Million',
        shareLabel: 'Roughly 1 in 3 (36.3%)',
        color: '#F3D078',
      },
      {
        name: 'In School',
        value: 45.25,
        percentText: '63.7%',
        displayValue: '~44.8 to 45.7 Million',
        shareLabel: 'Out of 71 Million (63.7%)',
        color: '#0C5F47',
      },
    ],
  },
  {
    id: 'gb',
    title: 'Gilgit-Baltistan',
    scopeLabel: 'Age Group 5-16',
    headlineStat: '125,000+',
    headlineCaption: 'children out of school across GB',
    totalChildrenLabel: 'Total children',
    totalChildrenValue: '450,000 to 550,000',
    outOfSchoolLabel: 'Out-of-school children',
    outOfSchoolValue: 'More than 125,000',
    summary:
      'Gilgit-Baltistan has 450,000 to 550,000 children, with more than 125,000 children out of school across its mountain valleys.',
    centerMetric: '25.0%',
    centerSublabel: 'Out of School',
    outPercent: 25,
    pieData: [
      {
        name: 'Out of School',
        value: 125000,
        percentText: '25.0%',
        displayValue: 'More than 125,000',
        shareLabel: '~25.0% of children',
        color: '#F3D078',
      },
      {
        name: 'In School',
        value: 375000,
        percentText: '75.0%',
        displayValue: '~325,000 to 425,000',
        shareLabel: 'From 450,000 to 550,000 total',
        color: '#0C5F47',
      },
    ],
  },
  {
    id: 'chitral',
    title: 'Chitral',
    scopeLabel: 'Age Group 5-16',
    headlineStat: '27,000+',
    headlineCaption: 'children out of school across Chitral',
    totalChildrenLabel: 'Total children',
    totalChildrenValue: '132,000 to 141,000',
    outOfSchoolLabel: 'Out-of-school children',
    outOfSchoolValue: 'More than 27,000',
    summary:
      'Chitral is home to 132,000 to 141,000 children, and more than 27,000 children across Upper and Lower Chitral are out of school.',
    centerMetric: '19.8%',
    centerSublabel: 'Out of School',
    outPercent: 19.8,
    pieData: [
      {
        name: 'Out of School',
        value: 27000,
        percentText: '19.8%',
        displayValue: 'More than 27,000',
        shareLabel: '~19.8% of children',
        color: '#F3D078',
      },
      {
        name: 'In School',
        value: 109500,
        percentText: '80.2%',
        displayValue: '~105,000 to 114,000',
        shareLabel: 'From 132,000 to 141,000 total',
        color: '#0C5F47',
      },
    ],
  },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: PieDatum }>;
}

function CustomPieTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-[#011F16] border border-white/15 rounded-xl px-4 py-3 shadow-lg text-left">
      <p className="font-display text-xs font-semibold uppercase tracking-wider text-white/75 mb-1">
        {item.name} ({item.percentText})
      </p>
      <p className="font-display text-base font-bold text-[#F3D078] tabular-nums">
        {item.displayValue}
      </p>
      <p className="font-sans text-xs text-white/75 tabular-nums mt-0.5">
        {item.shareLabel}
      </p>
    </div>
  );
}

interface CustomLabelProps {
  cx?: number;
  cy?: number;
  midAngle?: number;
  outerRadius?: number;
  payload?: PieDatum;
}

function renderSliceLabel({
  cx = 0,
  cy = 0,
  midAngle = 0,
  outerRadius = 80,
  payload,
}: CustomLabelProps) {
  if (!payload) return null;
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 20;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const isRightSide = x >= cx;

  return (
    <g>
      <text
        x={x}
        y={y - 4}
        textAnchor={isRightSide ? 'start' : 'end'}
        dominantBaseline="central"
        fill={payload.name === 'Out of School' ? '#F3D078' : '#FFFFFF'}
        className="font-display text-sm font-bold tabular-nums"
      >
        {payload.percentText}
      </text>
      <text
        x={x}
        y={y + 12}
        textAnchor={isRightSide ? 'start' : 'end'}
        dominantBaseline="central"
        fill="rgba(255,255,255,0.75)"
        className="font-sans text-[11px] font-medium"
      >
        {payload.name}
      </text>
    </g>
  );
}

export default function EducationCrisisMap() {
  const [activeRegion, setActiveRegion] = useState<RegionKey>('pakistan');
  const currentStat = REGION_STATS.find((r) => r.id === activeRegion) || REGION_STATS[0];

  return (
    <section
      id="education-crisis-map"
      aria-labelledby="crisis-map-heading"
      className="bg-[#004B36] text-white py-16 md:py-24 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-16">
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <h2
            id="crisis-map-heading"
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 [text-wrap:balance]"
          >
            Millions of Children Out of School
          </h2>
          <p className="font-sans text-base md:text-xl text-white/80 leading-relaxed">
            In Pakistan, 71 million children are aged 5-16, yet 25.3 to 26.2 million are not going to school. Roughly 1 in 3 school-age children are out of classrooms, with steep access barriers across Pakistan.
          </p>
        </div>

        {/* Centered Interactive Region Selector */}
        <div className="flex justify-center mb-10">
          <div
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#00281c] border border-white/10 rounded-xl"
            role="tablist"
            aria-label="Select region for breakdown"
          >
            {REGION_STATS.map((item) => {
              const isActive = activeRegion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveRegion(item.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D078] ${
                    isActive
                      ? 'bg-white text-[#004B36]'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Pie Chart + Active Region Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Pie Chart Card */}
          <div className="lg:col-span-6 bg-[#00281c] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-white/80 mb-3">
                <PieChartIcon className="w-4 h-4 text-[#F3D078] shrink-0" aria-hidden="true" />
                <span>{currentStat.title}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                School Attendance Breakdown
              </h3>
            </div>

            {/* Interactive Pie Chart with Both Percentages Always Visible */}
            <div className="relative w-full h-[300px] sm:h-[320px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={currentStat.pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    startAngle={90}
                    endAngle={-270}
                    innerRadius={54}
                    outerRadius={82}
                    paddingAngle={3}
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth={1.5}
                    label={renderSliceLabel}
                    labelLine={{ stroke: 'rgba(255,255,255,0.35)', strokeWidth: 1 }}
                    isAnimationActive={true}
                  >
                    {currentStat.pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Metric Summary inside Donut */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <span className="font-display text-xl sm:text-2xl font-bold text-[#F3D078] tabular-nums leading-tight">
                  {currentStat.centerMetric}
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-white/80 mt-0.5">
                  {currentStat.centerSublabel}
                </span>
              </div>
            </div>

            {/* Slice Legend Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 mt-2 border-t border-white/10">
              {currentStat.pieData.map((slice) => (
                <div key={slice.name} className="flex items-start gap-3 text-left">
                  <span
                    className="w-3.5 h-3.5 rounded-xs shrink-0 mt-1 border border-white/25"
                    style={{ backgroundColor: slice.color }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-sans text-xs text-white/65">
                      {slice.name} ({slice.percentText})
                    </p>
                    <p className="font-display text-sm sm:text-base font-bold text-white tabular-nums">
                      {slice.displayValue}
                    </p>
                    <p className="font-sans text-xs text-white/70 tabular-nums">
                      {slice.shareLabel}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center font-sans text-xs sm:text-sm text-white/75 pt-5 mt-5 border-t border-white/10">
              According to 2023 Census.
            </p>
          </div>

          {/* Right: Active Region Information Only */}
          <div className="lg:col-span-6 flex">
            <div className="w-full bg-[#00281c] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs sm:text-sm font-sans font-medium text-white/65 mb-2">
                      {currentStat.scopeLabel}
                    </p>
                    <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
                      {currentStat.title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#F3D078] tabular-nums leading-none">
                      {currentStat.headlineStat}
                    </div>
                    <div className="text-xs text-white/70 mt-1.5">
                      {currentStat.headlineCaption}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 my-4 border-y border-white/10">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/65 mb-1.5">
                      <Users className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                      <span>{currentStat.totalChildrenLabel}</span>
                    </div>
                    <div className="font-display text-lg sm:text-xl font-bold text-white tabular-nums">
                      {currentStat.totalChildrenValue}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/65 mb-1.5">
                      <AlertCircle className="w-4 h-4 text-[#F3D078] shrink-0" aria-hidden="true" />
                      <span>{currentStat.outOfSchoolLabel}</span>
                    </div>
                    <div className="font-display text-lg sm:text-xl font-bold text-[#F3D078] tabular-nums">
                      {currentStat.outOfSchoolValue}
                    </div>
                  </div>
                </div>

                <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed mt-6">
                  {currentStat.summary}
                </p>
              </div>

              {/* Visual Attendance Share Bar */}
              <div className="pt-6 mt-8 border-t border-white/10">
                <div className="flex items-center justify-between text-xs sm:text-sm font-sans mb-2.5">
                  <span className="text-[#F3D078] font-semibold tabular-nums">
                    Out of School: {currentStat.pieData[0].percentText}
                  </span>
                  <span className="text-white/80 font-semibold tabular-nums">
                    In School: {currentStat.pieData[1].percentText}
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-[#0C5F47] overflow-hidden border border-white/10 flex">
                  <div
                    className="h-full bg-[#F3D078] transition-all duration-300"
                    style={{ width: `${currentStat.outPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
