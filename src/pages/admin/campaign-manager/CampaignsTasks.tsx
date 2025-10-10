import { useState, useEffect } from 'react';
import { useAdminStore } from '../../../stores/admin';
import { useCampaignStore } from '../../../stores/campaign';
import { Task } from '../../../types/admin';
import { Campaign } from '../../../stores/campaign';
import { 
  Plus, 
  Calendar, 
  User, 
  Flag, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Users, 
  Briefcase, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  X, 
  IndianRupee, 
  MapPin, 
  Tag,
  Mail,
  Send,
  Bell
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { clsx } from 'clsx';

const CampaignsTasks = () => {
  const { getTasks, createTask, updateTaskStatus, currentAdmin } = useAdminStore();
  const { getCampaigns, updateCampaignStatus } = useCampaignStore();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showAssignCampaign, setShowAssignCampaign] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [showTaskMenu, setShowTaskMenu] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [showEditTask, setShowEditTask] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');
  const [activeTab, setActiveTab] = useState<'tasks' | 'campaigns' | 'team'>('tasks');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [selectedTeamMembers, setSelectedTeamMembers] = useState<string[]>([]);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'medium' as Task['priority'],
    dueDate: ''
  });
  
  // Mock team members with enhanced email integration
  const teamMembers = [
    { id: 'cm-1', name: 'John Smith', email: 'john@creatorhub.com', role: 'Campaign Manager', department: 'Operations' },
    { id: 'cm-2', name: 'Sarah Wilson', email: 'sarah@creatorhub.com', role: 'Campaign Executive', department: 'Campaigns' },
    { id: 'cm-3', name: 'Mike Johnson', email: 'mike@creatorhub.com', role: 'Campaign Executive', department: 'Campaigns' },
    { id: 'cm-4', name: 'Lisa Brown', email: 'lisa@creatorhub.com', role: 'Campaign Coordinator', department: 'Support' },
    { id: 'cm-5', name: 'Alex Chen', email: 'alex@creatorhub.com', role: 'Creative Director', department: 'Creative' },
    { id: 'cm-6', name: 'Emma Davis', email: 'emma@creatorhub.com', role: 'Analytics Specialist', department: 'Analytics' }
  ];
  
  // Email notification function
  const sendTaskNotification = async (email: string, task: Task) => {
    // In a real app, this would integrate with an email service like SendGrid, AWS SES, etc.
    console.log(`Sending email to ${email} about task: ${task.title}`);
    
    const emailData = {
      to: email,
      subject: `New Task Assigned: ${task.title}`,
      body: `
        <h2>New Task Assigned</h2>
        <p><strong>Task:</strong> ${task.title}</p>
        <p><strong>Description:</strong> ${task.description}</p>
        <p><strong>Priority:</strong> ${task.priority}</p>
        <p><strong>Due Date:</strong> ${formatDate(task.dueDate)}</p>
        <p><strong>Assigned by:</strong> ${currentAdmin?.name || 'Campaign Manager'}</p>
        <br>
        <p>Please log in to the admin panel to view and update the task status.</p>
        <p><a href="https://admin.creopact.com/tasks">View Task</a></p>
      `
    };
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    return emailData;
  };
  
  // General email notification function
  const sendEmailNotification = async (email: string, subject: string, body: string) => {
    console.log(`Sending email to ${email}: ${subject}`);
    
    const emailData = {
      to: email,
      subject,
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">${subject}</h2>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            ${body.replace(/\n/g, '<br>')}
          </div>
          <p style="color: #666; font-size: 14px;">
            This email was sent from the Creopact Admin Panel.<br>
            <a href="https://admin.creopact.com" style="color: #007bff;">Login to Admin Panel</a>
          </p>
        </div>
      `
    };
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    return emailData;
  };
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [tasksData, campaignsData] = await Promise.all([
          getTasks(),
          getCampaigns()
        ]);
        setTasks(tasksData);
        setCampaigns(campaignsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [getTasks, getCampaigns]);
  
  const handleCreateTask = async () => {
    if (!newTask.title.trim() || !newTask.assignedTo || !newTask.dueDate) {
      toast.error('Please fill all required fields');
      return;
    }
    
    try {
      const createdTask = await createTask(newTask);
      setTasks(prev => [...prev, createdTask]);
      
      // Send email notification to assigned team member
      const assignedMember = teamMembers.find(m => m.id === newTask.assignedTo);
      if (assignedMember) {
        await sendTaskNotification(assignedMember.email, createdTask);
        toast.success(`Task created and notification sent to ${assignedMember.name}!`);
      }
      
      setShowCreateTask(false);
      setNewTask({
        title: '',
        description: '',
        assignedTo: '',
        priority: 'medium',
        dueDate: ''
      });
    } catch (error) {
      toast.error('Failed to create task');
    }
  };
  
  const handleStatusUpdate = async (taskId: string, status: Task['status']) => {
    try {
      await updateTaskStatus(taskId, status);
      setTasks(prev => prev.map(task => 
        task.id === taskId ? { ...task, status } : task
      ));
      toast.success('Task status updated!');
    } catch (error) {
      toast.error('Failed to update task status');
    }
  };
  
  const handleCampaignStatusUpdate = async (campaignId: string, status: string) => {
    try {
      await updateCampaignStatus(campaignId, status as any);
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === campaignId ? { ...campaign, status: status as any } : campaign
      ));
      toast.success('Campaign status updated!');
    } catch (error) {
      toast.error('Failed to update campaign status');
    }
  };

  const handleEditTask = async () => {
    if (!editingTask) return;
    
    try {
      // In a real app, this would call an API to update the task
      setTasks(prev => prev.map(task => 
        task.id === editingTask.id ? editingTask : task
      ));
      setShowEditTask(null);
      setEditingTask(null);
      toast.success('Task updated successfully!');
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      // In a real app, this would call an API to delete the task
      setTasks(prev => prev.filter(task => task.id !== taskId));
      setShowDeleteConfirm(null);
      toast.success('Task deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };
  
  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };
  
  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      default: return 'text-green-500';
    }
  };

  const getPriorityBadgeColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    
    const matchesAssignee = assigneeFilter === 'all' || task.assignedTo === assigneeFilter;
    
    return matchesSearch && matchesPriority && matchesAssignee;
  });
  
  const pendingTasks = filteredTasks.filter(t => t.status === 'pending');
  const inProgressTasks = filteredTasks.filter(t => t.status === 'in_progress');
  const completedTasks = filteredTasks.filter(t => t.status === 'completed');
  
  const activeCampaigns = campaigns.filter(c => ['active', 'pending_approval'].includes(c.status));

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    handleStatusUpdate(taskId, status);
  };
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Campaigns & Tasks</h2>
          <p className="text-muted-foreground">Manage campaign assignments and team tasks</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setShowCreateTask(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus size={16} />
            Create Task
          </button>
          <button
            onClick={() => setShowAssignCampaign(true)}
            className="btn btn-outline flex items-center gap-2"
          >
            <Briefcase size={16} />
            Assign Campaign
          </button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending Tasks</p>
              <h3 className="text-2xl font-bold">{pendingTasks.length}</h3>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
        
        <div className="card border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">In Progress</p>
              <h3 className="text-2xl font-bold">{inProgressTasks.length}</h3>
            </div>
            <AlertTriangle className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="card border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Completed</p>
              <h3 className="text-2xl font-bold">{completedTasks.length}</h3>
            </div>
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="card border-l-4 border-primary">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Campaigns</p>
              <h3 className="text-2xl font-bold">{activeCampaigns.length}</h3>
            </div>
            <Briefcase className="h-8 w-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-muted p-1">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'tasks'
              ? 'bg-white shadow text-primary'
              : 'hover:bg-white/50'
          }`}
        >
          <Clock size={16} />
          <span>Tasks</span>
        </button>
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'campaigns'
              ? 'bg-white shadow text-primary'
              : 'hover:bg-white/50'
          }`}
        >
          <Briefcase size={16} />
          <span>Campaigns</span>
        </button>
        <button
          onClick={() => setActiveTab('team')}
          className={`flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            activeTab === 'team'
              ? 'bg-white shadow text-primary'
              : 'hover:bg-white/50'
          }`}
        >
          <Users size={16} />
          <span>Team & Email</span>
        </button>
      </div>

      {activeTab === 'tasks' && (
        <>
          {/* Filters */}
          <div className="card">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  className="input pl-10 w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium">Filters:</span>
                </div>
                
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="input max-w-[150px]"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                
                <select
                  value={assigneeFilter}
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                  className="input max-w-[180px]"
                >
                  <option value="all">All Assignees</option>
                  {teamMembers.map(member => (
                    <option key={member.id} value={member.id}>{member.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          
          {/* Kanban Board */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pending Column */}
            <div 
              className="space-y-4"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, 'pending')}
            >
              <div className="flex items-center justify-between gap-2 bg-yellow-50 p-3 rounded-t-lg border border-yellow-200">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-yellow-500" />
                  <h3 className="font-semibold">Pending</h3>
                </div>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
                  {pendingTasks.length}
                </span>
              </div>
              <div className="space-y-3 bg-yellow-50/30 p-4 rounded-b-lg border border-yellow-200 border-t-0 min-h-[500px]">
                {pendingTasks.map(task => (
                  <div 
                    key={task.id} 
                    className="card hover:shadow-md transition-shadow cursor-move group"
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                  >
                    <div className="flex items-start justify-between mb-2 relative">
                      <div className="flex-1 pr-8">
                        <h4 className="font-medium text-sm group-hover:text-primary transition-colors">{task.title}</h4>
                      </div>
                      <div className="absolute right-0 top-0">
                        <button 
                          onClick={() => setShowTaskMenu(showTaskMenu === task.id ? null : task.id)}
                          className="p-1 rounded-full hover:bg-muted"
                        >
                          <MoreHorizontal size={16} className="text-muted-foreground" />
                        </button>
                        
                        {showTaskMenu === task.id && (
                          <div className="absolute right-0 mt-1 w-36 bg-white rounded-md shadow-lg z-10 border">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  setEditingTask(task);
                                  setShowEditTask(task.id);
                                  setShowTaskMenu(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Edit size={14} className="mr-2" />
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  setShowDeleteConfirm(task.id);
                                  setShowTaskMenu(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                              >
                                <Trash2 size={14} className="mr-2" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {getDaysUntilDue(task.dueDate) <= 0 
                          ? <span className="text-red-500 font-medium">Overdue</span>
                          : getDaysUntilDue(task.dueDate) === 1
                            ? <span className="text-orange-500 font-medium">Due tomorrow</span>
                            : `Due in ${getDaysUntilDue(task.dueDate)} days`
                        }
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} className="text-muted-foreground" />
                        <span className="text-muted-foreground">{formatDate(task.dueDate)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={12} className="text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {teamMembers.find(m => m.id === task.assignedTo)?.name.split(' ')[0] || 'Unassigned'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t flex justify-end">
                      <button
                        onClick={() => handleStatusUpdate(task.id, 'in_progress')}
                        className="text-blue-600 hover:underline text-xs font-medium"
                      >
                        Start Task
                      </button>
                    </div>
                  </div>
                ))}
                
                {pendingTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                    <Clock size={24} className="mb-2 opacity-50" />
                    <p className="text-sm">No pending tasks</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* In Progress Column */}
            <div 
              className="space-y-4"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, 'in_progress')}
            >
              <div className="flex items-center justify-between gap-2 bg-blue-50 p-3 rounded-t-lg border border-blue-200">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={20} className="text-blue-500" />
                  <h3 className="font-semibold">In Progress</h3>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                  {inProgressTasks.length}
                </span>
              </div>
              <div className="space-y-3 bg-blue-50/30 p-4 rounded-b-lg border border-blue-200 border-t-0 min-h-[500px]">
                {inProgressTasks.map(task => (
                  <div 
                    key={task.id} 
                    className="card hover:shadow-md transition-shadow border-l-4 border-blue-500 cursor-move group"
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                  >
                    <div className="flex items-start justify-between mb-2 relative">
                      <div className="flex-1 pr-8">
                        <h4 className="font-medium text-sm group-hover:text-blue-600 transition-colors">{task.title}</h4>
                      </div>
                      <div className="absolute right-0 top-0">
                        <button 
                          onClick={() => setShowTaskMenu(showTaskMenu === task.id ? null : task.id)}
                          className="p-1 rounded-full hover:bg-muted"
                        >
                          <MoreHorizontal size={16} className="text-muted-foreground" />
                        </button>
                        
                        {showTaskMenu === task.id && (
                          <div className="absolute right-0 mt-1 w-36 bg-white rounded-md shadow-lg z-10 border">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  setEditingTask(task);
                                  setShowEditTask(task.id);
                                  setShowTaskMenu(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Edit size={14} className="mr-2" />
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  setShowDeleteConfirm(task.id);
                                  setShowTaskMenu(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                              >
                                <Trash2 size={14} className="mr-2" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {getDaysUntilDue(task.dueDate) <= 0 
                          ? <span className="text-red-500 font-medium">Overdue</span>
                          : getDaysUntilDue(task.dueDate) === 1
                            ? <span className="text-orange-500 font-medium">Due tomorrow</span>
                            : `Due in ${getDaysUntilDue(task.dueDate)} days`
                        }
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} className="text-muted-foreground" />
                        <span className="text-muted-foreground">{formatDate(task.dueDate)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={12} className="text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {teamMembers.find(m => m.id === task.assignedTo)?.name.split(' ')[0] || 'Unassigned'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t flex justify-end">
                      <button
                        onClick={() => handleStatusUpdate(task.id, 'completed')}
                        className="text-green-600 hover:underline text-xs font-medium"
                      >
                        Complete
                      </button>
                    </div>
                  </div>
                ))}
                
                {inProgressTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                    <AlertTriangle size={24} className="mb-2 opacity-50" />
                    <p className="text-sm">No tasks in progress</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Completed Column */}
            <div 
              className="space-y-4"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, 'completed')}
            >
              <div className="flex items-center justify-between gap-2 bg-green-50 p-3 rounded-t-lg border border-green-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <h3 className="font-semibold">Completed</h3>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                  {completedTasks.length}
                </span>
              </div>
              <div className="space-y-3 bg-green-50/30 p-4 rounded-b-lg border border-green-200 border-t-0 min-h-[500px]">
                {completedTasks.map(task => (
                  <div 
                    key={task.id} 
                    className="card hover:shadow-md transition-shadow border-l-4 border-green-500 opacity-75 cursor-move group"
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                  >
                    <div className="flex items-start justify-between mb-2 relative">
                      <div className="flex-1 pr-8">
                        <h4 className="font-medium text-sm group-hover:text-green-600 transition-colors">{task.title}</h4>
                      </div>
                      <div className="absolute right-0 top-0">
                        <button 
                          onClick={() => setShowTaskMenu(showTaskMenu === task.id ? null : task.id)}
                          className="p-1 rounded-full hover:bg-muted"
                        >
                          <MoreHorizontal size={16} className="text-muted-foreground" />
                        </button>
                        
                        {showTaskMenu === task.id && (
                          <div className="absolute right-0 mt-1 w-36 bg-white rounded-md shadow-lg z-10 border">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  setEditingTask(task);
                                  setShowEditTask(task.id);
                                  setShowTaskMenu(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Edit size={14} className="mr-2" />
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  setShowDeleteConfirm(task.id);
                                  setShowTaskMenu(null);
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                              >
                                <Trash2 size={14} className="mr-2" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className="text-xs text-green-600 font-medium">Completed</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} className="text-muted-foreground" />
                        <span className="text-muted-foreground">{formatDate(task.dueDate)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={12} className="text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {teamMembers.find(m => m.id === task.assignedTo)?.name.split(' ')[0] || 'Unassigned'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t">
                      <div className="text-xs text-muted-foreground">
                        Completed: {task.completedAt ? formatDate(task.completedAt) : 'Recently'}
                      </div>
                    </div>
                  </div>
                ))}
                
                {completedTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                    <CheckCircle2 size={24} className="mb-2 opacity-50" />
                    <p className="text-sm">No completed tasks</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'campaigns' && (
        <>
          {/* Campaign Assignment Section */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Campaign Assignments</h3>
              {currentAdmin?.role !== 'super_admin' && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-amber-50 px-3 py-1 rounded-full">
                  <Bell size={14} />
                  <span>Only Super Admin can edit campaign status</span>
                </div>
              )}
            </div>
            <div className="space-y-3">
              {activeCampaigns.slice(0, 5).map(campaign => (
                <div key={campaign.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:shadow-sm transition-shadow">
                  <div>
                    <h4 className="font-medium">{campaign.campaignName}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-muted-foreground">{campaign.brandName}</span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${campaign.campaignType === 'paid' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                        {campaign.campaignType === 'paid' ? `₹${campaign.paymentAmount?.toLocaleString()}` : 'Barter'}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Tag size={12} />
                        <span>{campaign.productName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>Due: {formatDate(campaign.endDate)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={12} />
                        <span>{campaign.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {campaign.status.replace('_', ' ')}
                    </span>
                    <select
                      onChange={(e) => handleCampaignStatusUpdate(campaign.id, e.target.value)}
                      className="input text-xs max-w-[150px]"
                      defaultValue={campaign.status}
                      disabled={currentAdmin?.role !== 'super_admin'}
                    >
                      <option value="draft">Draft</option>
                      <option value="pending_approval">Pending Approval</option>
                      <option value="approved">Approved</option>
                      <option value="active">Active</option>
                      <option value="script_confirmation">Script Confirmation</option>
                      <option value="product_dispatched">Product Dispatched</option>
                      <option value="product_received">Product Received</option>
                      <option value="shoot_started">Shoot Started</option>
                      <option value="store_visited">Store Visited</option>
                      <option value="shoot_completed">Shoot Completed</option>
                      <option value="video_uploaded">Video Uploaded</option>
                      <option value="feedback_given">Feedback Given</option>
                      <option value="completed">Completed</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'team' && (
        <>
          {/* Team Management Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Team Members */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Team Members</h3>
                <button
                  onClick={() => setShowEmailModal(true)}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Mail size={16} />
                  Send Email
                </button>
              </div>
              
              <div className="space-y-3">
                {teamMembers.map(member => (
                  <div key={member.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-medium">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-muted-foreground">{member.role} • {member.department}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          // In a real app, this would open a modal to view member details
                          toast.success(`Viewing ${member.name}'s details`);
                        }}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                        title="View Details"
                      >
                        <User size={14} />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedTeamMembers([member.id]);
                          setEmailSubject(`Quick message for ${member.name}`);
                          setShowEmailModal(true);
                        }}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                        title="Send Email"
                      >
                        <Send size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Email Templates */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Email Templates</h3>
              <div className="space-y-3">
                <div className="p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                     onClick={() => {
                       setEmailSubject('Task Assignment Notification');
                       setEmailBody('You have been assigned a new task. Please review and update the status accordingly.');
                       setShowEmailModal(true);
                     }}>
                  <h4 className="font-medium">Task Assignment</h4>
                  <p className="text-sm text-muted-foreground">Notify team members about new task assignments</p>
                </div>
                
                <div className="p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                     onClick={() => {
                       setEmailSubject('Campaign Status Update');
                       setEmailBody('Please find the latest update on campaign status and next steps.');
                       setShowEmailModal(true);
                     }}>
                  <h4 className="font-medium">Campaign Update</h4>
                  <p className="text-sm text-muted-foreground">Send campaign status updates to relevant team members</p>
                </div>
                
                <div className="p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                     onClick={() => {
                       setEmailSubject('Meeting Reminder');
                       setEmailBody('Reminder: Team meeting scheduled for tomorrow at 10 AM.');
                       setShowEmailModal(true);
                     }}>
                  <h4 className="font-medium">Meeting Reminder</h4>
                  <p className="text-sm text-muted-foreground">Send meeting reminders and updates</p>
                </div>
                
                <div className="p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                     onClick={() => {
                       setEmailSubject('Weekly Report');
                       setEmailBody('Please find attached the weekly campaign performance report.');
                       setShowEmailModal(true);
                     }}>
                  <h4 className="font-medium">Weekly Report</h4>
                  <p className="text-sm text-muted-foreground">Share weekly performance reports with the team</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Team Statistics */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Team Performance</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <Users size={24} className="mx-auto mb-2 text-primary" />
                <h4 className="font-bold text-lg">{teamMembers.length}</h4>
                <p className="text-sm text-muted-foreground">Total Members</p>
              </div>
              <div className="text-center p-4 bg-blue-500/5 rounded-lg">
                <Briefcase size={24} className="mx-auto mb-2 text-blue-500" />
                <h4 className="font-bold text-lg">{activeCampaigns.length}</h4>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
              </div>
              <div className="text-center p-4 bg-green-500/5 rounded-lg">
                <CheckCircle2 size={24} className="mx-auto mb-2 text-green-500" />
                <h4 className="font-bold text-lg">{completedTasks.length}</h4>
                <p className="text-sm text-muted-foreground">Completed Tasks</p>
              </div>
              <div className="text-center p-4 bg-orange-500/5 rounded-lg">
                <Clock size={24} className="mx-auto mb-2 text-orange-500" />
                <h4 className="font-bold text-lg">{pendingTasks.length}</h4>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
              </div>
            </div>
          </div>
        </>
      )}
      
      {/* Create Task Modal */}
      {showCreateTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Create New Task</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Task Title *</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter task title"
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Task description..."
                  className="input"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Assign To *</label>
                <select
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask(prev => ({ ...prev, assignedTo: e.target.value }))}
                  className="input"
                >
                  <option value="">Select team member</option>
                  {teamMembers.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.role}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask(prev => ({ ...prev, priority: e.target.value as Task['priority'] }))}
                    className="input"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Due Date *</label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
                    className="input"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setShowCreateTask(false)}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTask}
                className="btn btn-primary flex-1"
                disabled={!newTask.title.trim() || !newTask.assignedTo || !newTask.dueDate}
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Task Modal */}
      {showEditTask && editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Edit Task</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Task Title *</label>
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) => setEditingTask(prev => prev ? { ...prev, title: e.target.value } : null)}
                  placeholder="Enter task title"
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={editingTask.description}
                  onChange={(e) => setEditingTask(prev => prev ? { ...prev, description: e.target.value } : null)}
                  placeholder="Task description..."
                  className="input"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Assign To *</label>
                <select
                  value={editingTask.assignedTo}
                  onChange={(e) => setEditingTask(prev => prev ? { ...prev, assignedTo: e.target.value } : null)}
                  className="input"
                >
                  <option value="">Select team member</option>
                  {teamMembers.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.email})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={editingTask.priority}
                    onChange={(e) => setEditingTask(prev => prev ? { ...prev, priority: e.target.value as Task['priority'] } : null)}
                    className="input"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Due Date *</label>
                  <input
                    type="date"
                    value={editingTask.dueDate.split('T')[0]}
                    onChange={(e) => setEditingTask(prev => prev ? { ...prev, dueDate: e.target.value } : null)}
                    className="input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={editingTask.status}
                  onChange={(e) => setEditingTask(prev => prev ? { ...prev, status: e.target.value as Task['status'] } : null)}
                  className="input"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => {
                  setShowEditTask(null);
                  setEditingTask(null);
                }}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleEditTask}
                className="btn btn-primary flex-1"
                disabled={!editingTask.title.trim() || !editingTask.assignedTo || !editingTask.dueDate}
              >
                Update Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Delete Task</h3>
            <p className="text-muted-foreground mb-4">
              Are you sure you want to delete this task? This action cannot be undone.
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteTask(showDeleteConfirm)}
                className="btn btn-destructive flex-1"
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Email Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Send Email</h3>
              <button
                onClick={() => {
                  setShowEmailModal(false);
                  setSelectedTeamMembers([]);
                  setEmailSubject('');
                  setEmailBody('');
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Select Recipients</label>
                <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto border rounded-lg p-2">
                  {teamMembers.map(member => (
                    <label key={member.id} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={selectedTeamMembers.includes(member.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTeamMembers(prev => [...prev, member.id]);
                          } else {
                            setSelectedTeamMembers(prev => prev.filter(id => id !== member.id));
                          }
                        }}
                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <span>{member.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="Email subject"
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  placeholder="Type your message here..."
                  className="input"
                  rows={6}
                />
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => {
                  setShowEmailModal(false);
                  setSelectedTeamMembers([]);
                  setEmailSubject('');
                  setEmailBody('');
                }}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (selectedTeamMembers.length === 0) {
                    toast.error('Please select at least one recipient');
                    return;
                  }
                  
                  if (!emailSubject.trim() || !emailBody.trim()) {
                    toast.error('Please fill in subject and message');
                    return;
                  }
                  
                  // Send emails to selected team members
                  const recipients = selectedTeamMembers.map(id => 
                    teamMembers.find(m => m.id === id)?.email
                  ).filter(Boolean);
                  
                  for (const email of recipients) {
                    await sendEmailNotification(email, emailSubject, emailBody);
                  }
                  
                  toast.success(`Email sent to ${recipients.length} team member(s)!`);
                  setShowEmailModal(false);
                  setSelectedTeamMembers([]);
                  setEmailSubject('');
                  setEmailBody('');
                }}
                className="btn btn-primary flex-1"
                disabled={selectedTeamMembers.length === 0 || !emailSubject.trim() || !emailBody.trim()}
              >
                <Send size={16} className="mr-2" />
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignsTasks;