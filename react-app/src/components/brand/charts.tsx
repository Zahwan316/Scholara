import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatNumber } from '@/lib/format'
import type { KbkStat, TrendPoint } from '@/lib/types'

const tooltipStyle = {
  borderRadius: 8,
  border: '1px solid #DDE2EB',
  boxShadow: '0 4px 12px rgba(28,28,26,0.06)',
  fontSize: 12,
  padding: '8px 10px',
  color: '#181C21',
}

export function CitationAreaChart({
  data,
  height = 220,
  dataKey = 'citations',
  label = 'Sitasi',
}: {
  data: TrendPoint[]
  height?: number
  dataKey?: 'citations' | 'publications'
  label?: string
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="citationGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00559A" stopOpacity={0.18} />
            <stop offset="95%" stopColor="#00559A" stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 4" vertical={false} stroke="#E6E8EF" />
        <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5C6573' }} dy={6} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5C6573' }} />
        <Tooltip contentStyle={tooltipStyle} formatter={(value) => [formatNumber(Number(value)), label]} labelFormatter={(value) => `Tahun ${value}`} />
        <Area type="monotone" dataKey={dataKey} stroke="#00559A" strokeWidth={2} fill="url(#citationGradient)" activeDot={{ r: 3.5, strokeWidth: 2, stroke: '#fff', fill: '#00559A' }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function KbkBarChart({ data, height = 250 }: { data: KbkStat[]; height?: number }) {
  const chartData = data.map((item) => ({
    name: item.name
      .replace('Rekayasa Perangkat Lunak', 'RPL')
      .replace('Kecerdasan Buatan', 'AI')
      .replace('Sistem Informasi & Jaringan', 'SIJ'),
    Publikasi: item.publications_count,
    Sitasi: item.citations,
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }} barGap={4}>
        <CartesianGrid strokeDasharray="3 4" vertical={false} stroke="#E6E8EF" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5C6573' }} dy={6} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5C6573' }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="square" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#414752', paddingTop: 8 }} />
        <Bar dataKey="Publikasi" fill="#00559A" radius={[3, 3, 0, 0]} maxBarSize={34} />
        <Bar dataKey="Sitasi" fill="#9AB8A8" radius={[3, 3, 0, 0]} maxBarSize={34} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function KbkDonutChart({ data, height = 220 }: { data: KbkStat[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 4" horizontal={false} stroke="#E6E8EF" />
        <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5C6573' }} />
        <YAxis type="category" dataKey="name" width={170} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#414752' }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="publications_count" name="Publikasi" radius={[0, 4, 4, 0]} maxBarSize={16}>
          {data.map((entry) => (
            <Cell key={entry.id} fill={entry.color_tag} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
