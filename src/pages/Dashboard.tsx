import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Plus } from 'lucide-react';
import { CashflowSankey } from '@/components/CashflowSankey';

const netWorthData = [
  { date: 'Mar 01, 2026', value: 1692369.50 },
  { date: 'Mar 02, 2026', value: 1700000.00 },
  { date: 'Mar 03, 2026', value: 1695000.00 },
  { date: 'Mar 04, 2026', value: 1695000.00 },
  { date: 'Mar 05, 2026', value: 1800000.00 },
  { date: 'Mar 06, 2026', value: 2000000.00 },
  { date: 'Mar 07, 2026', value: 2050000.00 },
  { date: 'Mar 08, 2026', value: 2097669.26 },
];

const outflowData = [
  { name: 'Housing', value: 5242.00, color: '#ef4444' },
  { name: 'Uncategorized', value: 3326.00, color: '#6b7280' },
  { name: 'Food & Dining', value: 2468.15, color: '#f97316' },
  { name: 'Healthcare', value: 301.00, color: '#ec4899' },
  { name: 'Transportation', value: 136.00, color: '#3b82f6' },
  { name: 'Miscellaneous', value: 131.00, color: '#14b8a6' },
  { name: 'Shopping', value: 102.00, color: '#8b5cf6' },
  { name: 'Loan Interest', value: 100.00, color: '#f59e0b' },
  { name: 'Entertainment', value: 76.00, color: '#d946ef' },
  { name: 'Personal Care', value: 45.00, color: '#f43f5e' },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Welcome back, Jack</h1>
          <p className="text-zinc-500 mt-1">Here's what's happening with your finances</p>
        </div>
        <button className="bg-zinc-900 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-zinc-800 transition-colors">
          <Plus className="w-4 h-4" />
          New
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Sheet */}
        <Card className="lg:col-span-2 shadow-sm border-zinc-200/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
              Balance Sheet
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <h3 className="text-xl font-semibold">Assets</h3>
                  <span className="text-zinc-500 text-sm">· $2,256,385</span>
                </div>
                <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden flex mb-2">
                  <div className="h-full bg-purple-500" style={{ width: '7%' }}></div>
                  <div className="h-full bg-blue-500" style={{ width: '17%' }}></div>
                  <div className="h-full bg-cyan-500" style={{ width: '1%' }}></div>
                  <div className="h-full bg-teal-400" style={{ width: '75%' }}></div>
                </div>
                <div className="flex gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Cash 7%</div>
                  <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Investment 17%</div>
                  <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-500"></span> Crypto 0%</div>
                  <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-400"></span> Property 75%</div>
                </div>
              </div>

              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <h3 className="text-xl font-semibold">Liabilities</h3>
                  <span className="text-zinc-500 text-sm">· $248,691</span>
                </div>
                <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden flex mb-2">
                  <div className="h-full bg-red-500" style={{ width: '1%' }}></div>
                  <div className="h-full bg-fuchsia-500" style={{ width: '99%' }}></div>
                </div>
                <div className="flex gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Credit Card 1%</div>
                  <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-fuchsia-500"></span> Loan 99%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Outflows */}
        <Card className="shadow-sm border-zinc-200/60">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
              Outflows
            </CardTitle>
            <Select defaultValue="mtd">
              <SelectTrigger className="w-[80px] h-8 text-xs">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">MTD</SelectItem>
                <SelectItem value="ytd">YTD</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-6 items-center pt-4">
              <div className="relative w-48 h-48 flex-shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={outflowData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {outflowData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs text-zinc-500">Total Outflows</span>
                  <span className="text-xl font-semibold">$11,927.15</span>
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between text-[10px] font-medium text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-100 mb-2">
                  <span>Categories · 10</span>
                  <div className="flex gap-4 text-right">
                    <span className="w-20">Value</span>
                    <span className="w-12">Weight</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {outflowData.slice(0, 5).map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                        <span className="text-sm text-zinc-600">{item.name}</span>
                      </div>
                      <div className="flex gap-4 text-right text-sm">
                        <span className="w-20 font-medium">${item.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        <span className="w-12 text-zinc-500">{((item.value / 11927.15) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Net Worth */}
        <Card className="lg:col-span-2 shadow-sm border-zinc-200/60">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
              Net Worth
            </CardTitle>
            <Select defaultValue="mtd">
              <SelectTrigger className="w-[80px] h-8 text-xs">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">MTD</SelectItem>
                <SelectItem value="ytd">YTD</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="text-3xl font-semibold">$2,097,669.26</div>
              <div className="text-sm text-emerald-600 font-medium mt-1">
                $1,692,369.50 (↑ 417.6%) <span className="text-zinc-500 font-normal">vs. start of month</span>
              </div>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={netWorthData}>
                  <XAxis dataKey="date" hide />
                  <YAxis domain={['dataMin', 'dataMax']} hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Net Worth']}
                  />
                  <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-xs text-zinc-400 mt-2">
              <span>Mar 01, 2026</span>
              <span>Mar 08, 2026</span>
            </div>
          </CardContent>
        </Card>

        {/* Cashflow */}
        <Card className="lg:col-span-2 shadow-sm border-zinc-200/60">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
              Cashflow
            </CardTitle>
            <Select defaultValue="mtd">
              <SelectTrigger className="w-[80px] h-8 text-xs">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">MTD</SelectItem>
                <SelectItem value="ytd">YTD</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            <CashflowSankey />
          </CardContent>
        </Card>

        {/* Investments */}
        <Card className="shadow-sm border-zinc-200/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
              Investments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="text-2xl font-semibold">$375,569.81</div>
              <div className="text-sm text-zinc-500 mt-1">
                Total Return: <span className="text-red-500 font-medium">-$82,734.53 (-34.8%)</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-100">
                <span>Holding</span>
                <div className="flex gap-8 text-right">
                  <span className="w-12">Weight</span>
                  <span className="w-20">Value</span>
                  <span className="w-16">Return</span>
                </div>
              </div>
              
              {[
                { symbol: 'SOL-USD', name: 'Solana USD', weight: '39.3%', value: '$76,566.11', return: '-35.4%' },
                { symbol: 'SOL-USD', name: 'Solana USD', weight: '64.8%', value: '$67,092.76', return: '-33.5%' },
                { symbol: 'SOL-USD', name: 'Solana USD', weight: '60.2%', value: '$11,134.82', return: '-38.7%' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-[10px] font-medium text-zinc-500">
                      SO
                    </div>
                    <div>
                      <div className="text-sm font-medium">{item.symbol}</div>
                      <div className="text-xs text-zinc-500">{item.name}</div>
                    </div>
                  </div>
                  <div className="flex gap-8 text-right text-sm">
                    <span className="w-12 text-zinc-500">{item.weight}</span>
                    <span className="w-20 font-medium">{item.value}</span>
                    <span className="w-16 text-red-500">{item.return}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
