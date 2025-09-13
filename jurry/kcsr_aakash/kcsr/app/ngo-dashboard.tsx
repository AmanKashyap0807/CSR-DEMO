"use client"

import { useState } from "react"
import {
  BarChart,
  Bell,
  Calendar,
  FileText,
  Home,
  MessageSquare,
  PieChart,
  Plus,
  Settings,
  Upload,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

export default function NGODashboard() {
  const [ngoName, setNgoName] = useState("Green Earth Foundation")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar>
          <SidebarHeader className="border-b">
            <div className="flex items-center px-2 py-4">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold mr-2">
                K
              </div>
              <div className="font-semibold text-lg">KartvyaCSR</div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <a href="/ngo-dashboard.html">
                    <Home className="h-5 w-5" />
                    <span>Dashboard</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/ngo-projects.html">
                    <FileText className="h-5 w-5" />
                    <span>Projects</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/ngo-reports.html">
                    <BarChart className="h-5 w-5" />
                    <span>Reports</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#">
                    <Users className="h-5 w-5" />
                    <span>Partners</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#">
                    <MessageSquare className="h-5 w-5" />
                    <span>Messages</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#">
                    <Calendar className="h-5 w-5" />
                    <span>Calendar</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#">
                    <PieChart className="h-5 w-5" />
                    <span>Analytics</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#">
                    <Settings className="h-5 w-5" />
                    <span>Settings</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="border-t p-4">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
              <div>
                <p className="font-medium text-sm">NGO Admin</p>
                <p className="text-xs text-gray-500">admin@ngo.org</p>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1">
          <header className="bg-white shadow-sm">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center">
                <SidebarTrigger className="mr-4 md:hidden" />
                <h1 className="text-xl font-semibold">Dashboard</h1>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                </Button>
                <div className="w-8 h-8 rounded-full bg-gray-300"></div>
              </div>
            </div>
          </header>

          <main className="p-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Welcome, {ngoName}</h2>
              <p className="text-gray-600">Here's an overview of your CSR activities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Total CSR Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center">
                    <div className="text-3xl font-bold">12</div>
                    <div className="ml-2 text-xs text-green-600 bg-green-100 px-2 py-1 rounded">+2 this month</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Partner Companies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center">
                    <div className="text-3xl font-bold">8</div>
                    <div className="ml-2 text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">+1 this month</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Funds Received</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center">
                    <div className="text-3xl font-bold">₹24.5L</div>
                    <div className="ml-2 text-xs text-green-600 bg-green-100 px-2 py-1 rounded">+₹3.2L this month</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Your latest actions and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "Uploaded Report", project: "Clean Water Initiative", time: "2 hours ago" },
                      { action: "Project Approved", project: "Rural Education Program", time: "Yesterday" },
                      { action: "New Partner", project: "TechCorp joined as CSR partner", time: "3 days ago" },
                      { action: "Funds Received", project: "Green Energy Project", time: "1 week ago" },
                      { action: "Submitted Proposal", project: "Community Health Camp", time: "1 week ago" },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start pb-3 border-b last:border-0 last:pb-0">
                        <div className="w-2 h-2 mt-2 rounded-full bg-emerald-500 mr-3"></div>
                        <div>
                          <p className="font-medium">{activity.action}</p>
                          <p className="text-sm text-gray-600">{activity.project}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks you can perform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button className="h-auto py-6 flex flex-col items-center justify-center space-y-2">
                      <Plus className="h-6 w-6" />
                      <span>Submit New Project</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto py-6 flex flex-col items-center justify-center space-y-2"
                    >
                      <Users className="h-6 w-6" />
                      <span>View CSR Partners</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto py-6 flex flex-col items-center justify-center space-y-2"
                    >
                      <Upload className="h-6 w-6" />
                      <span>Upload Documents</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto py-6 flex flex-col items-center justify-center space-y-2"
                    >
                      <BarChart className="h-6 w-6" />
                      <span>Generate Reports</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Deadlines</CardTitle>
                <CardDescription>Project milestones and report submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Project</th>
                        <th className="text-left py-3 px-4 font-medium">Deadline</th>
                        <th className="text-left py-3 px-4 font-medium">Type</th>
                        <th className="text-left py-3 px-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4">Clean Water Initiative</td>
                        <td className="py-3 px-4">May 15, 2025</td>
                        <td className="py-3 px-4">Quarterly Report</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">Pending</span>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Rural Education Program</td>
                        <td className="py-3 px-4">May 20, 2025</td>
                        <td className="py-3 px-4">Milestone Completion</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">In Progress</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4">Green Energy Project</td>
                        <td className="py-3 px-4">June 1, 2025</td>
                        <td className="py-3 px-4">Final Report</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">Urgent</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
