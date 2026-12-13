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
  borderRadius: 12,
  border: '1px solid #EAECF2',
  boxShadow: '0 8px 24px rgba(17,24,39,0.08)',
  fontSize: 12,
  padding: '8px 12px',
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
            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.32} />
            <stop offset="95%" stopColor="#29C7C9" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="4 6" vertical={false} stroke="#EFF1F8" />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: '#9CA3AF' }}
          dy={6}
        />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9CA3AF' }} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(value) => [formatNumber(Number(value)), label]}
          labelFormatter={(value) => `Tahun ${value}`}
        />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke="#6366F1"
          strokeWidth={2.5}
          fill="url(#citationGradient)"
          activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff', fill: '#6366F1' }}
        />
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
        <CartesianGrid strokeDasharray="4 6" vertical={false} stroke="#EFF1F8" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9CA3AF' }} dy={6} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9CA3AF' }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend
          iconType="circle"
          iconSize={7}
          wrapperStyle={{ fontSize: 11, color: '#6B7280', paddingTop: 8 }}
        />
        <Bar dataKey="Publikasi" fill="#7C6FF6" radius={[6, 6, 0, 0]} maxBarSize={34} />
        <Bar dataKey="Sitasi" fill="#29C7C9" radius={[6, 6, 0, 0]} maxBarSize={34} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function KbkDonutChart({ data, height = 220 }: { data: KbkStat[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="4 6" horizontal={false} stroke="#EFF1F8" />
        <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9CA3AF' }} />
        <YAxis
          type="category"
          dataKey="name"
          width={170}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: '#6B7280' }}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="publications_count" name="Publikasi" radius={[0, 8, 8, 0]} maxBarSize={16}>
          {data.map((entry) => (
            <Cell key={entry.id} fill={entry.color_tag} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
