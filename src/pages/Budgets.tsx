import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, ChevronRight, Edit2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

const budgetData = [
  { name: 'Spent', value: 8696.37, color: '#ef4444' },
  { name: 'Remaining', value: 0, color: '#e5e7eb' },
];

const categories = [
  {
    id: 1,
    name: 'Entertainment',
    icon: '🎮',
    spent: 216.00,
    budgeted: 400.00,
    status: 'on_track',
    remaining: 184.00,
    subtext: '$7.67 suggested per day for 24 remaining days',
    color: '#10b981'
  },
  {
    id: 2,
    name: 'Food & Dining',
    icon: '🍔',
    spent: 1737.37,
    budgeted: 0.00,
    status: 'over_budget',
    overBy: 1737.37,
    color: '#ef4444',
    subcategories: [
      { id: 21, name: 'Coffee & Takeout', icon: '☕', spent: 0.00, budgeted: 0.00, status: 'over_budget', overBy: 1737.37, shared: true },
      { id: 22, name: 'Groceries', icon: '🛒', spent: 598.92, budgeted: 0.00, status: 'over_budget', overBy: 1737.37, shared: true },
      { id: 23, name: 'Restaurants', icon: '🍽️', spent: 38.00, budgeted: 0.00, status: 'over_budget', overBy: 1737.37, shared: true },
    ]
  },
  {
    id: 3,
    name: 'Healthcare',
    icon: '⚕️',
    spent: 301.00,
    budgeted: 0.00,
    status: 'over_budget',
    overBy: 301.00,
    color: '#ef4444'
  }
];

export function Budgets() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <h1 className="text-xl font-semibold tracking-tight">March 2026</h1>
        </div>
        <Button variant="outline" className="text-zinc-600">
          Today
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="flex items-center justify-center p-8">
            <div className="relative w-64 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={budgetData}
                    cx="50%"
                    cy="50%"
                    innerRadius={100}
                    outerRadius={110}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    {budgetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-sm text-zinc-500 font-medium">Spent</span>
                <span className="text-3xl font-semibold text-red-500 my-1">$8,696.37</span>
                <div className="flex items-center gap-1 text-xs text-zinc-500 bg-zinc-100 px-2 py-1 rounded-full pointer-events-auto cursor-pointer hover:bg-zinc-200 transition-colors">
                  <Edit2 className="w-3 h-3" />
                  of $1,360.50
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6 space-y-8">
            <Tabs defaultValue="budgeted" className="w-full">
              <TabsList className="h-10 w-full grid grid-cols-2 bg-zinc-100 p-1">
                <TabsTrigger value="budgeted" className="text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Budgeted</TabsTrigger>
                <TabsTrigger value="actual" className="text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Actual</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-6">
              <div>
                <div className="text-sm font-medium text-zinc-500 mb-1">Expected income</div>
                <div className="text-2xl font-semibold text-emerald-600 mb-2">$34,203.74</div>
                <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-emerald-500" style={{ width: '11%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-zinc-500">
                  <span>$3,828.78 earned</span>
                  <span>$30,374.96 left</span>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-zinc-500 mb-1">Budgeted</div>
                <div className="text-2xl font-semibold mb-2">$1,360.50</div>
                <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-zinc-800" style={{ width: '15%' }}></div>
                  <div className="h-full bg-red-500" style={{ width: '85%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-zinc-500">
                  <span>$8,696.37 spent</span>
                  <span className="text-red-500">$7,335.87 over</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200/60 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Categories</h2>
          <Button variant="outline" size="sm" className="gap-2 text-zinc-600">
            <Edit2 className="w-4 h-4" />
            Edit
          </Button>
        </div>

        <div className="px-6 py-3 flex items-center justify-between text-[10px] font-medium text-zinc-400 uppercase tracking-wider border-b border-zinc-100 bg-zinc-50/50">
          <div>Categories · 19</div>
          <div className="text-right">Amount</div>
        </div>

        <div className="divide-y divide-zinc-100">
          {categories.map((category) => (
            <div key={category.id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-sm">
                    {category.icon}
                  </div>
                  <span className="font-medium text-zinc-900">{category.name}</span>
                </div>
                {category.status === 'on_track' ? (
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 gap-1 font-normal">
                    <CheckCircle2 className="w-3 h-3" />
                    On Track
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200 gap-1 font-normal">
                    <AlertCircle className="w-3 h-3" />
                    Over Budget
                  </Badge>
                )}
              </div>

              <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden mb-3">
                <div 
                  className="h-full" 
                  style={{ 
                    width: category.status === 'over_budget' ? '100%' : `${(category.spent / category.budgeted) * 100}%`,
                    backgroundColor: category.color
                  }}
                ></div>
              </div>

              <div className="flex items-start justify-between text-sm">
                <div>
                  <div className="text-zinc-500">
                    Spent: <span className="font-medium text-zinc-900">${category.spent.toFixed(2)}</span>
                    <span className="mx-2">·</span>
                    Budgeted: <span className="font-medium text-zinc-900">${category.budgeted.toFixed(2)}</span>
                  </div>
                  {category.subtext && (
                    <div className="text-xs text-zinc-400 mt-1">{category.subtext}</div>
                  )}
                </div>
                <div className="text-right">
                  {category.status === 'on_track' ? (
                    <div className="text-zinc-500">
                      Remaining: <span className="font-medium text-emerald-600">${category.remaining?.toFixed(2)}</span>
                    </div>
                  ) : (
                    <div className="text-zinc-500">
                      Over by: <span className="font-medium text-red-500">${category.overBy?.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>

              {category.subcategories && (
                <div className="mt-6 space-y-6 pl-4 border-l-2 border-zinc-100">
                  {category.subcategories.map((sub) => (
                    <div key={sub.id} className="relative">
                      <div className="absolute -left-4 top-4 w-4 h-0.5 bg-zinc-100"></div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-zinc-50 flex items-center justify-center text-xs">
                            {sub.icon}
                          </div>
                          <span className="text-sm font-medium text-zinc-700">{sub.name}</span>
                        </div>
                        <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200 gap-1 font-normal text-[10px] h-5">
                          <AlertCircle className="w-3 h-3" />
                          Over Budget
                        </Badge>
                      </div>

                      <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden mb-2">
                        <div className="h-full bg-red-500 w-full"></div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <div className="text-zinc-500">
                          Spent: <span className="font-medium text-zinc-900">${sub.spent.toFixed(2)}</span>
                          <span className="mx-2">·</span>
                          Budgeted: <span className="font-medium text-zinc-900">${sub.budgeted.toFixed(2)}</span>
                          {sub.shared && <span className="ml-2 bg-zinc-100 px-1.5 py-0.5 rounded text-[10px]">shared</span>}
                        </div>
                        <div className="text-zinc-500">
                          Over by: <span className="font-medium text-red-500">${sub.overBy?.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
