"use client"

import { Home, Inbox, Settings, Shield, Database, Activity, FileText, Hash, LogOut, Building, Users, AlertTriangle, Tag, Box, List, UserCog, Server, Brain, ScrollText, TrendingDown, Cpu, Key, Skull } from "lucide-react"
import { logout } from "@/app/actions"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"

// Menu items.
const groups = [
	{
		label: "General",
		items: [
			{ title: "Dashboard", url: "/", icon: Home },
			{ title: "News", url: "/news", icon: Inbox },
		]
	},
	{
		label: "Intelligence",
		items: [
			{ title: "Events", url: "/events", icon: FileText },
			{ title: "Attributes", url: "/attributes", icon: Database },
			{ title: "Objects", url: "/objects", icon: Box },
			{ title: "Object Templates", url: "/object-templates", icon: Box },
			{ title: "Sightings", url: "/sightings", icon: Shield },
			{ title: "Event Reports", url: "/event-reports", icon: FileText },
		]
	},
	{
		label: "Context",
		items: [
			{ title: "Galaxies", url: "/galaxies", icon: Activity },
			{ title: "Tags", url: "/tags", icon: Hash },
			{ title: "Taxonomies", url: "/taxonomies", icon: Tag },
			{ title: "Warninglists", url: "/warninglists", icon: AlertTriangle },
			{ title: "Noticelists", url: "/noticelists", icon: List },
		]
	},
	{
		label: "Sharing",
		items: [
			{ title: "Feeds", url: "/feeds", icon: Inbox },
			{ title: "Organisations", url: "/organisations", icon: Building },
			{ title: "Sharing Groups", url: "/sharing-groups", icon: Users },
			{ title: "SG Blueprints", url: "/sharing-group-blueprints", icon: Users },
			{ title: "Collections", url: "/collections", icon: Box },
		]
	},
	{
		label: "Analysis",
		items: [
			{ title: "Analyst Data", url: "/analyst-data", icon: Brain },
			{ title: "Decaying Models", url: "/decaying-models", icon: TrendingDown },
		]
	},
	{
		label: "Administration",
		items: [
			{ title: "Users", url: "/users", icon: UserCog },
			{ title: "Servers", url: "/servers", icon: Server },
			{ title: "Jobs", url: "/jobs", icon: Cpu },
			{ title: "Logs", url: "/logs", icon: ScrollText },
			{ title: "Auth Keys", url: "/auth-keys", icon: Key },
		]
	},
	{
		label: "Settings",
		items: [
			{ title: "Settings", url: "/settings", icon: Settings },
		]
	}
]

export function AppSidebar() {
	return (
		<Sidebar>
			<SidebarHeader>
				<div className="flex items-center gap-2 px-2 py-2">
					<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
						<Skull className="size-4" />
					</div>
					<div className="grid flex-1 text-left text-sm leading-tight">
						<span className="truncate font-semibold">MISP Dashboard</span>
						<span className="truncate text-xs">CTI Platform</span>
					</div>
				</div>
			</SidebarHeader>
			<SidebarContent>
				{groups.map((group) => (
					<SidebarGroup key={group.label}>
						<SidebarGroupLabel>{group.label}</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{group.items.map((item) => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				))}
			</SidebarContent>
			<SidebarFooter>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton onClick={() => logout()}>
							<LogOut />
							<span>Logout</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	)
}
