'use client';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import * as React from 'react';
import { Home, CreditCard, ChartBar, Map, ChevronRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NavUser } from '@/components/NavUser';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, useSidebar } from '@/components/ui/sidebar';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

import Data from '@/src/data';
// This is sample data
const data = {
	user: {
		name: 'shadcn',
		email: 'm@example.com',
		avatar: '/avatars/shadcn.jpg',
	},
	navMain: [
		{
			title: 'Home',
			path: '/dashboard',
			icon: Home,
			isActive: true,
		},
		{
			title: 'Transactions',
			path: '/transactions',
			icon: CreditCard,
			isActive: false,
		},
		{
			title: 'Reports',
			path: '/reports',
			icon: ChartBar,
			isActive: false,
		},
		{
			title: 'Budgets',
			path: '/budgets',
			icon: Map,
			isActive: false,
		},
	],
	accounts: Data.accounts,
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	// Note: I'm using state to show active item.
	// IRL you should use the url/router.
	const [activeItem, setActiveItem] = React.useState(data.navMain[0]);
	const { setOpen } = useSidebar();
	return (
		<Sidebar collapsible="icon" className="overflow-hidden *:data-[sidebar=sidebar]:flex-row" {...props}>
			{/* This is the first sidebar */}
			{/* We disable collapsible and adjust width to icon. */}
			{/* This will make the sidebar appear as icons. */}
			<Sidebar
				collapsible="none"
				className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
				// className="w-fit border-r"
			>
				{/* <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="#">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    Ably // Product Title Here
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader> */}
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupContent className="px-1.5 md:px-0">
							{data.navMain.map((item) => (
								<SidebarMenuItem key={item.title}>
									<SidebarMenuButton
										tooltip={{
											children: item.title,
											hidden: false,
										}}
										onClick={() => {
											setActiveItem(item);
											setOpen(true);
										}}
										isActive={activeItem?.title === item.title}
										className="px-2.5 md:px-2"
									>
										<item.icon />
										<span>{item.title}</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
				<SidebarFooter>
					<NavUser user={data.user} />
				</SidebarFooter>
			</Sidebar>

			{/* This is the second sidebar */}
			{/* We disable collapsible and let it fill remaining space */}
			<Sidebar collapsible="none" className="hidden flex-1 md:flex">
				<SidebarHeader className="gap-3.5 border-b p-4 w-full">
					<TopTabs />
				</SidebarHeader>
				<SidebarContent>
					<SidebarGroup>
						<SidebarMenu>
							{Object.entries(data.accounts).map(([category, accounts]) => (
								<Collapsible key={category} asChild defaultOpen={false} className="group/collapsible">
									<SidebarMenuItem>
										<CollapsibleTrigger asChild>
											<SidebarMenuButton tooltip={category}>
												<ChevronRight className="transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
												<span className="mr-auto">{category}</span>
												<span>${accounts.reduce((acc, account) => acc + account.balance, 0).toFixed(2)}</span>
											</SidebarMenuButton>
										</CollapsibleTrigger>
										<CollapsibleContent>
											<SidebarMenuSub>
												{accounts.map((account) => (
													<SidebarMenuSubItem key={account.id}>
														<SidebarMenuSubButton asChild>
															<a href="#">
																<span>{account.name}</span>
															</a>
														</SidebarMenuSubButton>
													</SidebarMenuSubItem>
												))}
											</SidebarMenuSub>
										</CollapsibleContent>
									</SidebarMenuItem>
								</Collapsible>
							))}
						</SidebarMenu>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
		</Sidebar>
	);
}

export function TopTabs() {
	return (
		<Tabs defaultValue="all" className="w-full">
			<TabsList className="h-8 w-full grid grid-cols-3 p-0.5 bg-zinc-200/50">
				<TabsTrigger value="all" className="text-[10px] px-1 py-1 data-[state=active]:bg-white data-[state=active]:shadow-sm">
					All
				</TabsTrigger>
				<TabsTrigger value="assets" className="text-[10px] px-1 py-1 data-[state=active]:bg-white data-[state=active]:shadow-sm">
					Assets
				</TabsTrigger>
				<TabsTrigger value="debts" className="text-[10px] px-1 py-1 data-[state=active]:bg-white data-[state=active]:shadow-sm">
					Debts
				</TabsTrigger>
			</TabsList>
		</Tabs>
	);
}
