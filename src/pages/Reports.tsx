import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Printer, Download, ExternalLink, TrendingUp, TrendingDown, ChevronRight, ChevronDown } from 'lucide-react';

const incomeData = [
  { category: 'Other Investments', entries: 12, amount: 5377.25, percent: 58.4, color: '#f59e0b' },
  { category: 'Uncategorized', entries: 7, amount: 3001.00, percent: 32.6, color: '#9ca3af' },
  { category: 'Food & Dining', entries: 1, amount: 827.78, percent: 9.0, color: '#f97316' },
];

const expenseData = [
  { category: 'Housing', entries: 12, amount: 5242.00, percent: 41.9, color: '#ef4444', isParent: true },
  { category: 'Rent/Mortgage', entries: 1, amount: 2800.00, percent: 22.4, color: '#ef4444', isChild: true },
  { category: 'Utilities', entries: 10, amount: 1342.00, percent: 10.7, color: '#ef4444', isChild: true },
  { category: 'Uncategorized', entries: 6, amount: 3326.00, percent: 26.6, color: '#9ca3af' },
  { category: 'Food & Dining', entries: 14, amount: 2557.01, percent: 20.4, color: '#f97316', isParent: true },
  { category: 'Groceries', entries: 5, amount: 590.78, percent: 4.7, color: '#f97316', isChild: true },
  { category: 'Restaurants', entries: 1, amount: 38.00, percent: 0.3, color: '#f97316', isChild: true },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
          <p className="text-zinc-500 mt-1">Comprehensive insights into your financial health</p>
        </div>
        <Button variant="outline" className="gap-2 text-zinc-600">
          <Printer className="w-4 h-4" />
          Print Report
        </Button>
      </div>

      <div className="flex items-center gap-4 border-b border-zinc-200 pb-4">
        <Tabs defaultValue="monthly" className="w-auto">
          <TabsList className="h-9 bg-transparent p-0 gap-6">
            <TabsTrigger value="monthly" className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-zinc-900 data-[state=active]:border-b-2 data-[state=active]:border-zinc-900 rounded-none px-0 pb-2">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly" className="text-sm font-medium text-zinc-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-2">Quarterly</TabsTrigger>
            <TabsTrigger value="ytd" className="text-sm font-medium text-zinc-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-2">Year to Date</TabsTrigger>
            <TabsTrigger value="6m" className="text-sm font-medium text-zinc-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-2">Last 6 Months</TabsTrigger>
            <TabsTrigger value="custom" className="text-sm font-medium text-zinc-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-2">Custom Range</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="text-sm text-zinc-500">
        Showing data from Mar 1, 2026 to Mar 31, 2026
      </div>

      <div className="grid grid-cols-4 gap-6">
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              Total Income
            </div>
            <div className="text-3xl font-semibold mb-2">$3,828.78</div>
            <div className="text-sm text-red-500 font-medium flex items-center gap-1">
              ↓ -87.8% <span className="text-zinc-400 font-normal">vs previous period</span>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 mb-2">
              <TrendingDown className="w-4 h-4 text-red-500" />
              Total Expenses
            </div>
            <div className="text-3xl font-semibold mb-2">$12,525.15</div>
            <div className="text-sm text-emerald-500 font-medium flex items-center gap-1">
              ↓ -47.1% <span className="text-zinc-400 font-normal">vs previous period</span>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 mb-2">
              <span className="w-4 h-4 rounded-full border-2 border-zinc-300 flex items-center justify-center text-[10px]"></span>
              Net Savings
            </div>
            <div className="text-3xl font-semibold text-red-500 mb-2">-$8,696.37</div>
            <div className="text-sm text-zinc-400">Income minus expenses</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 mb-2">
              <span className="w-4 h-4 rounded-full border-2 border-zinc-300 flex items-center justify-center text-[10px]"></span>
              Budget Performance
            </div>
            <div className="text-3xl font-semibold mb-4">2174.1%</div>
            <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-red-500 w-full"></div>
            </div>
            <div className="text-sm text-zinc-400">of budget used</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-medium text-zinc-700 cursor-pointer hover:text-zinc-900">
          <ChevronRight className="w-5 h-5" />
          Trends & Insights
        </div>
        
        <div className="border border-zinc-200/60 rounded-xl shadow-sm bg-white overflow-hidden">
          <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
            <div className="flex items-center gap-2 text-lg font-medium text-zinc-900">
              <ChevronDown className="w-5 h-5" />
              Activity Breakdown
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2 text-zinc-600 h-8">
                <Download className="w-3.5 h-3.5" />
                CSV
              </Button>
              <Button variant="outline" size="sm" className="gap-2 text-zinc-600 h-8">
                <ExternalLink className="w-3.5 h-3.5" />
                Open in Google Sheets
              </Button>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-emerald-500 font-medium mb-4">
                <TrendingUp className="w-4 h-4" />
                Income: $9,206.03
              </div>
              
              <div className="flex items-center justify-between text-[10px] font-medium text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-100 mb-2 px-2">
                <div className="w-[50%]">Category</div>
                <div className="w-[25%] text-right">Amount</div>
                <div className="w-[25%] text-right">% of Total</div>
              </div>
              
              <div className="space-y-1">
                {incomeData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 px-2 hover:bg-zinc-50 rounded-md transition-colors">
                    <div className="w-[50%] flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                      <span className="text-sm font-medium text-zinc-700">{item.category}</span>
                      <span className="text-xs text-zinc-400">({item.entries} entries)</span>
                    </div>
                    <div className="w-[25%] text-right text-sm font-medium text-emerald-500">
                      ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div className="w-[25%] text-right text-sm text-zinc-500">
                      {item.percent}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-red-500 font-medium mb-4">
                <TrendingDown className="w-4 h-4" />
                Expenses: $12,517.01
              </div>
              
              <div className="flex items-center justify-between text-[10px] font-medium text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-100 mb-2 px-2">
                <div className="w-[50%]">Category</div>
                <div className="w-[25%] text-right">Amount</div>
                <div className="w-[25%] text-right">% of Total</div>
              </div>
              
              <div className="space-y-1">
                {expenseData.map((item, i) => (
                  <div key={i} className={`flex items-center justify-between py-2 px-2 hover:bg-zinc-50 rounded-md transition-colors ${item.isChild ? 'pl-8' : ''}`}>
                    <div className="w-[50%] flex items-center gap-3">
                      {item.isChild ? (
                        <div className="w-4 h-4 border-l-2 border-b-2 border-zinc-200 rounded-bl-md ml-1 -mt-4"></div>
                      ) : (
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                      )}
                      <span className="text-sm font-medium text-zinc-700">{item.category}</span>
                      <span className="text-xs text-zinc-400">({item.entries} entries)</span>
                    </div>
                    <div className="w-[25%] text-right text-sm font-medium text-red-500">
                      ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div className="w-[25%] text-right text-sm text-zinc-500">
                      {item.percent}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
