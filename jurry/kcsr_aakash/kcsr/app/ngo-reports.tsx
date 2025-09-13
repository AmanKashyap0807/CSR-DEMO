"use client"

import type React from "react"
import { useState } from "react"
import {
  BarChart,
  Bell,
  Calendar,
  Download,
  Edit,
  Eye,
  FileText,
  Filter,
  Home,
  MessageSquare,
  MoreHorizontal,
  PieChart,
  Search,
  Settings,
  Trash2,
  Upload,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample reports data
const reportsData = [
  {
    id: 1,
    title: "Q1 Progress Report - Clean Water Initiative",
    project: "Clean Water Initiative",
    date: "Mar 31, 2025",
    status: "Approved",
    type: "Quarterly",
    fileSize: "2.4 MB",
  },
  {
    id: 2,
    title: "Mid-Year Impact Assessment - Rural Education Program",
    project: "Rural Education Program",
    date: "Feb 15, 2025",
    status: "Pending Review",
    type: "Impact Assessment",
    fileSize: "4.1 MB",
  },
  {
    id: 3,
    title: "Financial Utilization Report - Green Energy Project",
    project: "Green Energy Project",
    date: "Apr 10, 2025",
    status: "Approved",
    type: "Financial",
    fileSize: "1.8 MB",
  },
  {
    id: 4,
    title: "Beneficiary Feedback Analysis - Community Health Camp",
    project: "Community Health Camp",
    date: "Jan 25, 2025",
    status: "Needs Revision",
    type: "Feedback",
    fileSize: "3.2 MB",
  },
  {
    id: 5,
    title: "Project Completion Report - Skill Development Initiative",
    project: "Skill Development Initiative",
    date: "Mar 5, 2025",
    status: "Approved",
    type: "Final",
    fileSize: "5.7 MB",
  },
]

// Sample projects for dropdown
const projectsOptions = [
  { id: 1, name: "Clean Water Initiative" },
  { id: 2, name: "Rural Education Program" },
  { id: 3, name: "Green Energy Project" },
  { id: 4, name: "Community Health Camp" },
  { id: 5, name: "Skill Development Initiative" },
]

export default function NGOReports() {
  const [reports, setReports] = useState(reportsData)
  const [filterStatus, setFilterStatus] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [isUploadReportOpen, setIsUploadReportOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("all-reports")

  // Filter reports based on status and search query
  const filteredReports = reports.filter((report) => {
    const matchesStatus = filterStatus === "All" || report.status === filterStatus
    const matchesSearch =
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.project.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  // Handle report upload
  const handleUploadReport = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would upload the report to the server
    setIsUploadReportOpen(false)
  }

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
                <SidebarMenuButton asChild>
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
                <SidebarMenuButton asChild isActive>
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
                <h1 className="text-xl font-semibold">Upload & Track Impact Reports</h1>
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
            <Tabs defaultValue="all-reports" value={activeTab} onValueChange={setActiveTab} className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
                <TabsList>
                  <TabsTrigger value="all-reports">All Reports</TabsTrigger>
                  <TabsTrigger value="pending">Pending Review</TabsTrigger>
                  <TabsTrigger value="approved">Approved</TabsTrigger>
                  <TabsTrigger value="needs-revision">Needs Revision</TabsTrigger>
                </TabsList>

                <Dialog open={isUploadReportOpen} onOpenChange={setIsUploadReportOpen}>
                  <DialogTrigger asChild>
                    <Button className="flex items-center">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload New Report
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Upload Impact Report</DialogTitle>
                      <DialogDescription>Submit a new report for your CSR project.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleUploadReport}>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="report-project">Project</Label>
                          <Select>
                            <SelectTrigger id="report-project">
                              <SelectValue placeholder="Select project" />
                            </SelectTrigger>
                            <SelectContent>
                              {projectsOptions.map((project) => (
                                <SelectItem key={project.id} value={project.id.toString()}>
                                  {project.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="report-title">Report Title</Label>
                          <Input id="report-title" placeholder="Enter report title" required />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="report-type">Report Type</Label>
                          <Select>
                            <SelectTrigger id="report-type">
                              <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="quarterly">Quarterly Progress Report</SelectItem>
                              <SelectItem value="financial">Financial Utilization Report</SelectItem>
                              <SelectItem value="impact">Impact Assessment Report</SelectItem>
                              <SelectItem value="milestone">Milestone Completion Report</SelectItem>
                              <SelectItem value="final">Final Project Report</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="report-description">Description</Label>
                          <Textarea
                            id="report-description"
                            placeholder="Brief description of the report contents"
                            rows={3}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="report-file">Upload Report File</Label>
                          <Input id="report-file" type="file" required />
                          <p className="text-xs text-gray-500">Accepted formats: PDF, DOCX, XLSX (Max: 10MB)</p>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="report-attachments">Additional Attachments (optional)</Label>
                          <Input id="report-attachments" type="file" multiple />
                          <p className="text-xs text-gray-500">Upload supporting documents, images, or data files</p>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setIsUploadReportOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Upload Report</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-6">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search reports..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="Pending Review">Pending Review</SelectItem>
                      <SelectItem value="Approved">Approved</SelectItem>
                      <SelectItem value="Needs Revision">Needs Revision</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <TabsContent value="all-reports">
                <Card>
                  <CardHeader>
                    <CardTitle>All Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Report Title</th>
                            <th className="text-left py-3 px-4 font-medium">Project</th>
                            <th className="text-left py-3 px-4 font-medium">Date</th>
                            <th className="text-left py-3 px-4 font-medium">Type</th>
                            <th className="text-left py-3 px-4 font-medium">Status</th>
                            <th className="text-left py-3 px-4 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredReports.map((report) => (
                            <tr key={report.id} className="border-b">
                              <td className="py-3 px-4">
                                <div className="flex items-center">
                                  <FileText className="h-4 w-4 mr-2 text-gray-500" />
                                  <span>{report.title}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4">{report.project}</td>
                              <td className="py-3 px-4">{report.date}</td>
                              <td className="py-3 px-4">{report.type}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    report.status === "Approved"
                                      ? "bg-green-100 text-green-800"
                                      : report.status === "Pending Review"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  {report.status}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Download className="h-4 w-4" />
                                  </Button>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="sm">
                                        <MoreHorizontal className="h-4 w-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem className="flex items-center">
                                        <Eye className="mr-2 h-4 w-4" />
                                        <span>View Details</span>
                                      </DropdownMenuItem>
                                      <DropdownMenuItem className="flex items-center">
                                        <Download className="mr-2 h-4 w-4" />
                                        <span>Download</span>
                                      </DropdownMenuItem>
                                      <DropdownMenuItem className="flex items-center">
                                        <Edit className="mr-2 h-4 w-4" />
                                        <span>Edit</span>
                                      </DropdownMenuItem>
                                      <DropdownMenuItem className="flex items-center text-red-600">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        <span>Delete</span>
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {filteredReports.length === 0 && (
                        <div className="text-center py-12">
                          <div className="mx-auto w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                            <FileText className="h-6 w-6 text-gray-500" />
                          </div>
                          <h3 className="text-lg font-medium">No reports found</h3>
                          <p className="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pending">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Review Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Report Title</th>
                            <th className="text-left py-3 px-4 font-medium">Project</th>
                            <th className="text-left py-3 px-4 font-medium">Date</th>
                            <th className="text-left py-3 px-4 font-medium">Type</th>
                            <th className="text-left py-3 px-4 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reports
                            .filter((report) => report.status === "Pending Review")
                            .map((report) => (
                              <tr key={report.id} className="border-b">
                                <td className="py-3 px-4">
                                  <div className="flex items-center">
                                    <FileText className="h-4 w-4 mr-2 text-gray-500" />
                                    <span>{report.title}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-4">{report.project}</td>
                                <td className="py-3 px-4">{report.date}</td>
                                <td className="py-3 px-4">{report.type}</td>
                                <td className="py-3 px-4">
                                  <div className="flex items-center space-x-2">
                                    <Button variant="ghost" size="sm">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="approved">
                <Card>
                  <CardHeader>
                    <CardTitle>Approved Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Report Title</th>
                            <th className="text-left py-3 px-4 font-medium">Project</th>
                            <th className="text-left py-3 px-4 font-medium">Date</th>
                            <th className="text-left py-3 px-4 font-medium">Type</th>
                            <th className="text-left py-3 px-4 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reports
                            .filter((report) => report.status === "Approved")
                            .map((report) => (
                              <tr key={report.id} className="border-b">
                                <td className="py-3 px-4">
                                  <div className="flex items-center">
                                    <FileText className="h-4 w-4 mr-2 text-gray-500" />
                                    <span>{report.title}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-4">{report.project}</td>
                                <td className="py-3 px-4">{report.date}</td>
                                <td className="py-3 px-4">{report.type}</td>
                                <td className="py-3 px-4">
                                  <div className="flex items-center space-x-2">
                                    <Button variant="ghost" size="sm">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="needs-revision">
                <Card>
                  <CardHeader>
                    <CardTitle>Reports Needing Revision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Report Title</th>
                            <th className="text-left py-3 px-4 font-medium">Project</th>
                            <th className="text-left py-3 px-4 font-medium">Date</th>
                            <th className="text-left py-3 px-4 font-medium">Type</th>
                            <th className="text-left py-3 px-4 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reports
                            .filter((report) => report.status === "Needs Revision")
                            .map((report) => (
                              <tr key={report.id} className="border-b">
                                <td className="py-3 px-4">
                                  <div className="flex items-center">
                                    <FileText className="h-4 w-4 mr-2 text-gray-500" />
                                    <span>{report.title}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-4">{report.project}</td>
                                <td className="py-3 px-4">{report.date}</td>
                                <td className="py-3 px-4">{report.type}</td>
                                <td className="py-3 px-4">
                                  <div className="flex items-center space-x-2">
                                    <Button variant="ghost" size="sm">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      <Edit className="h-4 w-4 mr-1" />
                                      Edit & Resubmit
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
