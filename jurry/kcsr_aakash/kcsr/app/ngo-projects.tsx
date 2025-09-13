"use client"

import type React from "react"
import { useState } from "react"
import {
  BarChart,
  Bell,
  Calendar,
  Edit,
  Eye,
  FileText,
  Filter,
  Home,
  MessageSquare,
  MoreHorizontal,
  PieChart,
  Plus,
  Search,
  Settings,
  Trash2,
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

// Sample project data
const projectsData = [
  {
    id: 1,
    title: "Clean Water Initiative",
    description:
      "Providing clean drinking water to rural communities through installation of water purification systems.",
    status: "Approved",
    dateSubmitted: "Jan 15, 2025",
    budget: "₹12,50,000",
    company: "EcoTech Solutions",
  },
  {
    id: 2,
    title: "Rural Education Program",
    description: "Setting up digital classrooms in 15 village schools to improve education quality and accessibility.",
    status: "Funded",
    dateSubmitted: "Feb 3, 2025",
    budget: "₹8,75,000",
    company: "TechCorp India",
  },
  {
    id: 3,
    title: "Green Energy Project",
    description: "Installing solar panels in underserved communities to provide sustainable electricity.",
    status: "Pending",
    dateSubmitted: "Mar 10, 2025",
    budget: "₹15,00,000",
    company: "SunPower Ltd",
  },
  {
    id: 4,
    title: "Community Health Camp",
    description: "Organizing health checkup camps in remote villages with focus on preventive healthcare.",
    status: "Pending",
    dateSubmitted: "Apr 5, 2025",
    budget: "₹5,25,000",
    company: "MediCare Group",
  },
  {
    id: 5,
    title: "Skill Development Initiative",
    description: "Training youth from marginalized communities in digital skills for better employment opportunities.",
    status: "Approved",
    dateSubmitted: "Apr 22, 2025",
    budget: "₹7,80,000",
    company: "DigitalSkills Inc",
  },
]

export default function NGOProjects() {
  const [projects, setProjects] = useState(projectsData)
  const [filterStatus, setFilterStatus] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false)

  // Filter projects based on status and search query
  const filteredProjects = projects.filter((project) => {
    const matchesStatus = filterStatus === "All" || project.status === filterStatus
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  // Add new project
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would add the project to the database
    setIsAddProjectOpen(false)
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
                <SidebarMenuButton asChild isActive>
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
                <h1 className="text-xl font-semibold">Manage CSR Projects</h1>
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search projects..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Approved">Approved</SelectItem>
                      <SelectItem value="Funded">Funded</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Dialog open={isAddProjectOpen} onOpenChange={setIsAddProjectOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Add New CSR Project</DialogTitle>
                    <DialogDescription>Fill in the details to submit a new CSR project proposal.</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddProject}>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="project-title">Project Title</Label>
                        <Input id="project-title" placeholder="Enter project title" required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="project-description">Description</Label>
                        <Textarea
                          id="project-description"
                          placeholder="Describe the project objectives, impact, and implementation plan"
                          rows={4}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="project-budget">Budget (₹)</Label>
                          <Input id="project-budget" type="text" placeholder="e.g., 10,00,000" required />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="project-duration">Duration (months)</Label>
                          <Input id="project-duration" type="number" min="1" placeholder="e.g., 12" required />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="project-location">Location</Label>
                          <Input id="project-location" placeholder="Project implementation location" required />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="project-category">Category</Label>
                          <Select>
                            <SelectTrigger id="project-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="education">Education</SelectItem>
                              <SelectItem value="healthcare">Healthcare</SelectItem>
                              <SelectItem value="environment">Environment</SelectItem>
                              <SelectItem value="rural-development">Rural Development</SelectItem>
                              <SelectItem value="skill-development">Skill Development</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="project-documents">Attach Documents (optional)</Label>
                        <Input id="project-documents" type="file" multiple />
                        <p className="text-xs text-gray-500">
                          Upload project proposal, budget breakdown, or any supporting documents (PDF, DOCX, XLSX)
                        </p>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsAddProjectOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Submit Project</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="overflow-hidden">
                  <CardHeader className="bg-gray-50 pb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <p className="text-sm text-gray-500">Submitted on {project.dateSubmitted}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === "Approved"
                              ? "bg-green-100 text-green-800"
                              : project.status === "Pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : project.status === "Funded"
                                  ? "bg-blue-100 text-blue-800"
                                  : project.status === "Completed"
                                    ? "bg-purple-100 text-purple-800"
                                    : "bg-red-100 text-red-800"
                          }`}
                        >
                          {project.status}
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="flex items-center">
                              <Eye className="mr-2 h-4 w-4" />
                              <span>View Details</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center">
                              <Edit className="mr-2 h-4 w-4" />
                              <span>Edit Project</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              <span>Delete</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p className="text-sm text-gray-700 mb-4">{project.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Budget</p>
                        <p className="font-medium">{project.budget}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Partner Company</p>
                        <p className="font-medium">{project.company}</p>
                      </div>
                      <div className="flex justify-start md:justify-end">
                        <Button variant="outline" size="sm" className="mr-2">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredProjects.length === 0 && (
                <div className="text-center py-12">
                  <div className="mx-auto w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                    <FileText className="h-6 w-6 text-gray-500" />
                  </div>
                  <h3 className="text-lg font-medium">No projects found</h3>
                  <p className="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
