import {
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
  borderRadius: 4,
  border: '2px solid #111111',
  boxShadow: '3px 3px 0px #111111',
  backgroundColor: '#FFFFFF',
  fontSize: 12,
  fontWeight: 700,
  padding: '8px 10px',
  color: '#111111',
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
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#111111" strokeOpacity={0.15} />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={{ stroke: '#111111', strokeWidth: 2 }}
          tick={{ fontSize: 11, fill: '#111111', fontWeight: 700 }}
          dy={6}
        />
        <YAxis
          tickLine={false}
          axisLine={{ stroke: '#111111', strokeWidth: 2 }}
          tick={{ fontSize: 11, fill: '#111111', fontWeight: 700 }}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(value) => [formatNumber(Number(value)), label]}
          labelFormatter={(value) => `Tahun ${value}`}
        />
        <Bar
          dataKey={dataKey}
          name={label}
          fill="#38BDF8"
          stroke="#111111"
          strokeWidth={2}
          radius={[2, 2, 0, 0]}
          maxBarSize={36}
        />
      </BarChart>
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
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#111111" strokeOpacity={0.15} />
        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={{ stroke: '#111111', strokeWidth: 2 }}
          tick={{ fontSize: 11, fill: '#111111', fontWeight: 700 }}
          dy={6}
        />
        <YAxis
          tickLine={false}
          axisLine={{ stroke: '#111111', strokeWidth: 2 }}
          tick={{ fontSize: 11, fill: '#111111', fontWeight: 700 }}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="square" iconSize={10} wrapperStyle={{ fontSize: 11, fontWeight: 700, color: '#111111', paddingTop: 8 }} />
        <Bar dataKey="Publikasi" fill="#38BDF8" stroke="#111111" strokeWidth={2} radius={[2, 2, 0, 0]} maxBarSize={34} />
        <Bar dataKey="Sitasi" fill="#FACC15" stroke="#111111" strokeWidth={2} radius={[2, 2, 0, 0]} maxBarSize={34} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function KbkDonutChart({ data, height = 220 }: { data: KbkStat[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#111111" strokeOpacity={0.15} />
        <XAxis
          type="number"
          tickLine={false}
          axisLine={{ stroke: '#111111', strokeWidth: 2 }}
          tick={{ fontSize: 11, fill: '#111111', fontWeight: 700 }}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={170}
          tickLine={false}
          axisLine={{ stroke: '#111111', strokeWidth: 2 }}
          tick={{ fontSize: 11, fill: '#111111', fontWeight: 700 }}
        />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar
          dataKey="publications_count"
          name="Publikasi"
          stroke="#111111"
          strokeWidth={2}
          radius={[0, 2, 2, 0]}
          maxBarSize={18}
        >
          {data.map((entry, idx) => {
            const palette = ['#38BDF8', '#4ADE80', '#C084FC', '#FACC15', '#FB923C']
            return <Cell key={entry.id} fill={palette[idx % palette.length]} />
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
