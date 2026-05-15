import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Users, Home, DollarSign, AlertCircle, LayoutDashboard, 
  Settings, LogOut, Bell, Search, Menu, Plus, MapPin, ChevronDown, CheckCircle2, Clock, Filter, Download, MoreHorizontal, TrendingUp, TrendingDown, ArrowRight, User, Activity, Globe, Edit, Trash2, UploadCloud, X, PanelLeftClose, PanelLeftOpen, Phone, Moon, Sun, Camera, Image
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { translations } from '../translations';

const StatCard = ({ title, value, icon: Icon, colorClass, borderColor, subtitle, trendValue, trendType }) => (
  <div className={`bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group flex flex-col h-full`}>
    <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${borderColor} group-hover:w-2 transition-all duration-300`}></div>
    
    <div className="flex justify-between items-start mb-4 pl-2">
      <div>
        <p className="text-slate-500 text-sm font-bold tracking-wide">{title}</p>
        <h3 className="text-3xl font-extrabold text-slate-800 mt-2 tracking-tight">{value}</h3>
      </div>
      <div className={`p-3.5 rounded-2xl ${colorClass}`}>
        <Icon size={24} />
      </div>
    </div>
    
    <div className="pl-2 mt-auto pt-4 flex items-center gap-2">
      {trendType === 'good' && <div className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg"><TrendingUp size={14} /> {trendValue}</div>}
      {trendType === 'urgent' && <div className="flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-1 rounded-lg"><TrendingUp size={14} /> {trendValue}</div>}
      {trendType === 'warning' && <div className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-1 rounded-lg"><TrendingDown size={14} /> {trendValue}</div>}
      {trendType === 'neutral' && <div className="flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-1 rounded-lg"><ArrowRight size={14} /> {trendValue}</div>}
      
      <span className="text-xs font-semibold text-slate-400">{subtitle}</span>
    </div>
  </div>
);

const revenueData = [
  { name: 'May', amount: 12000 },
  { name: 'Jun', amount: 15000 },
  { name: 'Jul', amount: 14500 },
  { name: 'Aug', amount: 18000 },
  { name: 'Sep', amount: 20000 },
  { name: 'Oct', amount: 24500 },
];

const occupancyData = [
  { name: 'Occupied', value: 142 },
  { name: 'Available', value: 8 },
];
const COLORS = ['#4F46E5', '#F1F5F9'];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const role = location.state?.role || 'admin';
  const [activeTab, setActiveTab] = useState(role === 'admin' ? 'dashboard' : 'complaints');
  const [lang, setLang] = useState('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedResident, setSelectedResident] = useState(null);
  const [residents, setResidents] = useState([]);
  const [newResident, setNewResident] = useState({ name: '', phone: '', room: '', roomType: '1BHK', aadharCardUrl: 'uploaded-path.pdf' });

  React.useEffect(() => {
    fetch('http://localhost:5000/api/residents')
      .then(res => res.json())
      .then(data => setResidents(data))
      .catch(err => console.error(err));
  }, []);

  const handleAddResident = async () => {
    const residentPayload = { ...newResident, status: 'Paid', dueAmount: 0, photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(newResident.name)}&background=random` };
    try {
      const response = await fetch('http://localhost:5000/api/residents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(residentPayload)
      });
      if (response.ok) {
        const added = await response.json();
        setResidents(prev => [added, ...prev]);
      } else {
        // Fallback if DB throws error
        setResidents(prev => [residentPayload, ...prev]);
      }
    } catch (err) {
      console.error("Backend error, falling back to local state:", err);
      // Fallback if backend is down
      setResidents(prev => [residentPayload, ...prev]);
    }
    setShowAddModal(false);
    setNewResident({ name: '', phone: '', room: '', roomType: '1BHK', aadharCardUrl: 'uploaded-path.pdf' });
  };

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const t = (key) => translations[lang]?.[key] || translations['en'][key] || key;

  const searchableSections = [
    ...(role === 'admin' ? [{ id: 'dashboard', name: t('dashboard'), type: 'page' }, { id: 'students', name: t('students'), type: 'page' }] : []),
    { id: 'rooms', name: t('rooms'), type: 'page' },
    { id: 'payments', name: t('payments'), type: 'page' },
    { id: 'complaints', name: t('complaints'), type: 'page' },
    { id: 'settings', name: t('settings'), type: 'page' },
  ];

  const globalSearchData = [
    { id: 'students', name: 'Rahul Sharma', desc: 'Room 101', type: 'resident' },
    { id: 'students', name: 'Amit Kumar', desc: 'Room 205', type: 'resident' },
    { id: 'students', name: 'Sneha Patel', desc: 'Room 302', type: 'resident' },
    { id: 'rooms', name: 'Room 101', desc: 'Ground Floor', type: 'room' },
    { id: 'rooms', name: 'Room 205', desc: '1st Floor', type: 'room' },
    { id: 'complaints', name: 'Water Leak', desc: 'Room 101', type: 'complaint' },
    { id: 'complaints', name: 'AC Not Working', desc: 'Room 205', type: 'complaint' },
    { id: 'payments', name: '$450 Due', desc: 'Amit Kumar', type: 'payment' },
    { id: 'payments', name: '$800 Due', desc: 'Karan Singh', type: 'payment' },
  ];

  const filteredResults = [
    ...searchableSections.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())),
    ...globalSearchData.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      d.desc.toLowerCase().includes(searchQuery.toLowerCase())
    )
  ].slice(0, 6);

  const stats = [
    { 
      title: t('total_students'), 
      value: '142', 
      icon: Users, 
      colorClass: 'bg-indigo-50 text-indigo-600', 
      borderColor: 'bg-indigo-500',
      subtitle: 'vs last month',
      trendValue: '12%',
      trendType: 'neutral'
    },
    { 
      title: t('available_rooms'), 
      value: '12', 
      icon: Home, 
      colorClass: 'bg-emerald-50 text-emerald-600', 
      borderColor: 'bg-emerald-500',
      subtitle: 'rooms left',
      trendValue: '2 new',
      trendType: 'good'
    },
    { 
      title: t('pending_dues'), 
      value: '$4,250', 
      icon: DollarSign, 
      colorClass: 'bg-amber-50 text-amber-600', 
      borderColor: 'bg-amber-500',
      subtitle: 'overdue payments',
      trendValue: '3',
      trendType: 'warning'
    },
    { 
      title: t('open_complaints'), 
      value: '5', 
      icon: AlertCircle, 
      colorClass: 'bg-rose-50 text-rose-600', 
      borderColor: 'bg-rose-500',
      subtitle: 'require attention',
      trendValue: '2 urgent',
      trendType: 'urgent'
    },
  ];

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return (
        <div className="space-y-6 max-w-[85rem]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{t('welcome')}</h2>
              <p className="text-slate-500 mt-1 font-medium">{t('overview_desc')}</p>
            </div>
            {role === 'admin' && (
              <button onClick={() => setShowAddModal(true)} className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-sm">
                <Plus size={18} /> {t('add_student')}
              </button>
            )}
          </div>

          {role === 'admin' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => <StatCard key={index} {...stat} />)}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{t('monthly_revenue')}</h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">{t('monthly_revenue_desc')}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold">
                  <TrendingUp size={14} /> +22.5%
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B', fontWeight: 600 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B', fontWeight: 600 }} tickFormatter={(value) => `$${value/1000}k`} dx={-10} />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', padding: '12px' }} />
                    <Area type="monotone" dataKey="amount" stroke="#4F46E5" strokeWidth={4} fillOpacity={1} fill="url(#colorAmount)" activeDot={{ r: 6, strokeWidth: 0, fill: '#4F46E5' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col">
              <div>
                <h3 className="text-xl font-bold text-slate-800">{t('occupancy_rate')}</h3>
                <p className="text-sm text-slate-500 font-medium mt-1">{t('occupancy_rate_desc')}</p>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center relative mt-4">
                <div className="h-56 w-56 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={occupancyData} cx="50%" cy="50%" innerRadius={70} outerRadius={95} paddingAngle={4} dataKey="value" stroke="none" cornerRadius={6}>
                        {occupancyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-4xl font-extrabold text-slate-800">94%</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{t('filled')}</span>
                  </div>
                </div>
                <div className="flex justify-between w-full mt-4 px-2">
                  <div className="text-center bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 flex-1 mr-2">
                    <div className="flex justify-center items-center gap-1.5 text-xs font-bold text-slate-500 mb-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div> {t('occupied')}
                    </div>
                    <span className="text-xl font-bold text-slate-800">142</span>
                  </div>
                  <div className="text-center bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 flex-1 ml-2">
                    <div className="flex justify-center items-center gap-1.5 text-xs font-bold text-slate-500 mb-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div> {t('available')}
                    </div>
                    <span className="text-xl font-bold text-slate-800">8</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">{t('todays_collections')}</h3>
                <button onClick={() => setActiveTab('payments')} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition">{t('view_all')}</button>
              </div>
              <div className="space-y-4 flex-1">
                {[
                  { name: 'Sneha Patel', room: '301', amount: '$600', time: '10 mins ago', status: 'Paid' },
                  { name: 'Karan Singh', room: '105B', amount: '$450', time: '2 hours ago', status: 'Paid' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:border-indigo-100 hover:bg-white transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-800">{item.name}</h4>
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">Room {item.room} • {item.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-slate-800">{item.amount}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">{t('pending_complaints_title')}</h3>
                <button onClick={() => setActiveTab('complaints')} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition">{t('go_to_complaints')}</button>
              </div>
              <div className="space-y-4 flex-1">
                {[
                  { title: 'AC Not Working', room: '102A', time: 'Today, 10:30 AM', priority: 'High' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col p-5 rounded-2xl border border-slate-100 hover:border-rose-100 hover:bg-rose-50/30 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                        <AlertCircle size={18} className="text-rose-500" />
                        {item.title}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700">
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-500">Room {item.room} • {item.time}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800 font-bold rounded-xl transition">
                  <Activity size={18} /> {t('view_recent_activity')}
                </button>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Today's Tasks</h3>
                <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition">View All</button>
              </div>
              <div className="space-y-3 flex-1">
                {[
                  { title: 'Inspect Room 205B', time: '11:00 AM', status: 'pending' },
                  { title: 'Review Monthly Rent Report', time: '02:00 PM', status: 'pending' },
                  { title: 'Call Electrician', time: '04:30 PM', status: 'completed' }
                ].map((task, idx) => (
                  <div key={idx} className={`flex items-start gap-3 p-4 rounded-xl border transition-colors ${task.status === 'completed' ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 hover:border-indigo-200 cursor-pointer'}`}>
                    <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border-2 shrink-0 ${task.status === 'completed' ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-300 bg-white'}`}>
                      {task.status === 'completed' && <CheckCircle2 size={12} strokeWidth={3} />}
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${task.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-800'}`}>{task.title}</p>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="relative">
                  <input type="text" placeholder="Add new task..." className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition text-sm" />
                  <button className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'students') {
      const dummyResidents = [
        { name: 'Rahul Sharma', photo: 'https://i.pravatar.cc/150?u=rahul', room: '101', floor: 'Ground Floor', roomType: '2BHK', phone: '+91 9876543210', status: 'Paid', dueAmount: '$0', dueDate: '' },
        { name: 'Amit Kumar', photo: 'https://i.pravatar.cc/150?u=amit', room: '205', floor: '1st Floor', roomType: '1BHK', phone: '+91 8765432109', status: 'Pending', dueAmount: '$450', dueDate: '15th May' },
        { name: 'Sneha Patel', photo: 'https://i.pravatar.cc/150?u=sneha', room: '302', floor: '2nd Floor', roomType: '3BHK', phone: '+91 7654321098', status: 'Paid', dueAmount: '$0', dueDate: '' },
        { name: 'Karan Singh', photo: 'https://i.pravatar.cc/150?u=karan', room: '405', floor: '3rd Floor', roomType: '4BHK', phone: '+91 6543210987', status: 'Pending', dueAmount: '$800', dueDate: '10th May' },
        { name: 'Priya Desai', photo: 'https://i.pravatar.cc/150?u=priya', room: '102', floor: 'Ground Floor', roomType: '2BHK', phone: '+91 5432109876', status: 'Paid', dueAmount: '$0', dueDate: '' },
        { name: 'Vikram Verma', photo: 'https://i.pravatar.cc/150?u=vikram', room: '201', floor: '1st Floor', roomType: '1BHK', phone: '+91 4321098765', status: 'Paid', dueAmount: '$0', dueDate: '' },
        { name: 'Anjali Nair', photo: 'https://i.pravatar.cc/150?u=anjali', room: '305', floor: '2nd Floor', roomType: '3BHK', phone: '+91 3210987654', status: 'Pending', dueAmount: '$600', dueDate: '12th May' },
        { name: 'Rohan Gupta', photo: 'https://i.pravatar.cc/150?u=rohan', room: '401', floor: '3rd Floor', roomType: '4BHK', phone: '+91 2109876543', status: 'Paid', dueAmount: '$0', dueDate: '' },
      ];

      const displayedResidents = residents.length > 0 ? residents : dummyResidents;

      return (
        <div className="space-y-6 max-w-[85rem]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">Residents Directory</h3>
              <p className="text-sm text-slate-500 mt-1 font-medium">Manage and monitor all hostel occupants.</p>
            </div>
            <button onClick={() => setShowAddModal(true)} className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-md shadow-indigo-600/20">
              <Plus size={18} /> {t('add_student')}
            </button>
          </div>

          <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col">
            <div className="flex flex-wrap items-center gap-4 p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                <Filter size={16} className="text-slate-400 group-hover:text-indigo-500" />
                <select className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer appearance-none pr-4">
                  <option>All Status</option>
                  <option>Paid</option>
                  <option>Pending</option>
                </select>
                <ChevronDown size={14} className="text-slate-400 -ml-2" />
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                <Home size={16} className="text-slate-400 group-hover:text-indigo-500" />
                <select className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer appearance-none pr-4">
                  <option>All Floors</option>
                  <option>Ground Floor</option>
                  <option>1st Floor</option>
                  <option>2nd Floor</option>
                  <option>3rd Floor</option>
                </select>
                <ChevronDown size={14} className="text-slate-400 -ml-2" />
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                <LayoutDashboard size={16} className="text-slate-400 group-hover:text-indigo-500" />
                <select className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer appearance-none pr-4">
                  <option>All Room Types</option>
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>4 BHK</option>
                </select>
                <ChevronDown size={14} className="text-slate-400 -ml-2" />
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-slate-50/30">
              {displayedResidents.map((res, idx) => (
                <div key={idx} onClick={() => setSelectedResident(res)} className="bg-white border border-slate-200 rounded-[1.5rem] p-5 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 hover:border-indigo-200 transition-all group relative overflow-hidden flex flex-col cursor-pointer">
                  {/* Background accent */}
                  <div className={`absolute top-0 left-0 right-0 h-24 ${res.status === 'Paid' ? 'bg-emerald-50' : 'bg-rose-50'} transition-colors`}></div>
                  
                  <div className="relative z-10 flex flex-col items-center pt-2">
                    <div className="relative">
                      <img src={res.photo} alt={res.name} className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md bg-white" />
                      <div className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white ${res.status === 'Paid' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                    </div>
                    
                    <h4 className="text-lg font-extrabold text-slate-800 mt-3 tracking-tight">{res.name}</h4>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">Room {res.room}</span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">{res.roomType}</span>
                    </div>
                  </div>
                  
                  <div className="mt-5 space-y-3 relative z-10 flex-1 flex flex-col justify-end">
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div>
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Payment Status</p>
                        <p className={`text-sm font-bold mt-0.5 ${res.status === 'Paid' ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {res.status === 'Paid' ? 'Cleared' : `${res.dueAmount} Due`}
                        </p>
                      </div>
                      {res.status !== 'Paid' && <p className="text-[10px] font-extrabold text-rose-600 bg-rose-100 border border-rose-200 px-2 py-1 rounded-lg">by {res.dueDate}</p>}
                      {res.status === 'Paid' && <CheckCircle2 size={18} className="text-emerald-500" />}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2 relative z-10">
                    <button onClick={(e) => e.stopPropagation()} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white font-bold transition shadow-sm border border-indigo-100">
                      <Phone size={16} /> Call
                    </button>
                    <button onClick={(e) => e.stopPropagation()} className="p-2.5 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-200 font-bold transition border border-slate-200">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'rooms') {
      const dummyRooms = [
        { id: '101', floor: 'Ground Floor', type: '2BHK', capacity: 4, occupants: [{ name: 'Rahul Sharma', photo: 'https://i.pravatar.cc/150?u=rahul' }, { name: 'Priya Desai', photo: 'https://i.pravatar.cc/150?u=priya' }], status: 'Partially Filled' },
        { id: '201', floor: '1st Floor', type: '1BHK', capacity: 2, occupants: [{ name: 'Vikram Verma', photo: 'https://i.pravatar.cc/150?u=vikram' }, { name: 'Suresh Rao', photo: 'https://i.pravatar.cc/150?u=suresh' }], status: 'Full' },
        { id: '205', floor: '1st Floor', type: '3BHK', capacity: 6, occupants: [{ name: 'Amit Kumar', photo: 'https://i.pravatar.cc/150?u=amit' }], status: 'Partially Filled' },
        { id: '302', floor: '2nd Floor', type: '3BHK', capacity: 6, occupants: [{ name: 'Sneha Patel', photo: 'https://i.pravatar.cc/150?u=sneha' }], status: 'Partially Filled' },
        { id: '401', floor: '3rd Floor', type: '4BHK', capacity: 8, occupants: [{ name: 'Rohan Gupta', photo: 'https://i.pravatar.cc/150?u=rohan' }, { name: 'Karan Singh', photo: 'https://i.pravatar.cc/150?u=karan' }, { name: 'Vivek', photo: 'https://i.pravatar.cc/150?u=vivek' }, { name: 'Anjali', photo: 'https://i.pravatar.cc/150?u=anjali' }, { name: 'Neha', photo: 'https://i.pravatar.cc/150?u=neha' }, { name: 'Raj', photo: 'https://i.pravatar.cc/150?u=raj' }, { name: 'Simran', photo: 'https://i.pravatar.cc/150?u=simran' }, { name: 'Vijay', photo: 'https://i.pravatar.cc/150?u=vijay' }], status: 'Full' },
        { id: '102', floor: 'Ground Floor', type: '1BHK', capacity: 2, occupants: [], status: 'Empty' },
        { id: '305', floor: '2nd Floor', type: '1BHK', capacity: 2, occupants: [], status: 'Empty' },
        { id: '405', floor: '3rd Floor', type: '2BHK', capacity: 4, occupants: [], status: 'Empty' },
      ];
      
      const sortedRooms = [...dummyRooms].sort((a, b) => {
        if (a.status === 'Full' && b.status !== 'Full') return -1;
        if (b.status === 'Full' && a.status !== 'Full') return 1;
        if (a.status === 'Partially Filled' && b.status === 'Empty') return -1;
        if (b.status === 'Partially Filled' && a.status === 'Empty') return 1;
        return a.id.localeCompare(b.id);
      });

      return (
        <div className="space-y-6 max-w-[85rem]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">Room Allocation</h3>
              <p className="text-sm text-slate-500 mt-1 font-medium">Monitor room availability and current occupants.</p>
            </div>
            <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-md shadow-indigo-600/20">
              <Plus size={18} /> Add Room
            </button>
          </div>

          <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col">
            <div className="flex flex-wrap items-center gap-4 p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                <Filter size={16} className="text-slate-400 group-hover:text-indigo-500" />
                <select className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer appearance-none pr-4">
                  <option>All Status</option>
                  <option>Empty</option>
                  <option>Partially Filled</option>
                  <option>Full</option>
                </select>
                <ChevronDown size={14} className="text-slate-400 -ml-2" />
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                <Home size={16} className="text-slate-400 group-hover:text-indigo-500" />
                <select className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer appearance-none pr-4">
                  <option>All Floors</option>
                  <option>Ground Floor</option>
                  <option>1st Floor</option>
                  <option>2nd Floor</option>
                  <option>3rd Floor</option>
                </select>
                <ChevronDown size={14} className="text-slate-400 -ml-2" />
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                <LayoutDashboard size={16} className="text-slate-400 group-hover:text-indigo-500" />
                <select className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer appearance-none pr-4">
                  <option>All Room Types</option>
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>4 BHK</option>
                </select>
                <ChevronDown size={14} className="text-slate-400 -ml-2" />
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 bg-slate-50/30">
              {sortedRooms.map((room, idx) => {
                const occupancyPercent = (room.occupants.length / room.capacity) * 100;
                const cleanStatus = room.status === 'Full' ? 'Needs cleaning' : 'Clean';
                const cleanIcon = cleanStatus === 'Clean' ? 'bg-emerald-500' : 'bg-amber-500';

                return (
                <div key={idx} className="bg-white border border-slate-200 rounded-[1.5rem] p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all group flex flex-col h-full relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 ${room.status === 'Empty' ? 'bg-emerald-500' : room.status === 'Full' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-2xl font-extrabold text-slate-800 tracking-tight">Room {room.id}</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">{room.type}</span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">{room.floor}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider ${room.status === 'Empty' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : room.status === 'Full' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                        {room.status}
                      </span>
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 border border-slate-100 rounded-md">
                        <span className={`w-2 h-2 rounded-full ${cleanIcon}`}></span>
                        <span className="text-[10px] font-extrabold text-slate-500">{cleanStatus}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Occupancy</p>
                      <p className="text-sm font-bold text-slate-700">{room.occupants.length} / {room.capacity}</p>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full mb-4 overflow-hidden">
                      <div className={`h-full rounded-full ${room.status === 'Full' ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${occupancyPercent}%` }}></div>
                    </div>
                    
                    {room.occupants.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {room.occupants.map((occ, i) => (
                          <div key={i} className="flex items-center gap-2 px-2 py-1.5 bg-slate-50 border border-slate-100 rounded-lg">
                            <img src={occ.photo} alt={occ.name} className="w-6 h-6 rounded-full object-cover" />
                            <span className="text-xs font-bold text-slate-700">{occ.name.split(' ')[0]}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-20 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-xl bg-slate-50/50">
                        <p className="text-sm font-bold text-slate-400">Ready for occupancy</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button className="w-full py-2.5 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 font-bold transition border border-slate-200">
                      Manage Room
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'payments') {
      return (
        <div className="space-y-6 max-w-[85rem]">
          <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between p-8 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-extrabold text-slate-800">{t('fee_status')}</h3>
                <p className="text-sm text-slate-500 mt-1 font-medium">{t('track_fee')}</p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 text-slate-600 hover:bg-slate-100 font-bold rounded-xl transition">
                  <Filter size={18} /> {t('filter')}
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold rounded-xl transition">
                  <Download size={18} /> {t('export')}
                </button>
              </div>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50/50 text-slate-400 font-semibold uppercase tracking-wider text-xs border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5">{t('resident_details')}</th>
                    <th className="px-8 py-5">{t('amount')}</th>
                    <th className="px-8 py-5">{t('due_date')}</th>
                    <th className="px-8 py-5">{t('status')}</th>
                    <th className="px-8 py-5 text-right">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <tr className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">RS</div>
                        <div>
                          <div className="font-bold text-slate-800 text-base">Rahul Sharma</div>
                          <div className="text-xs text-slate-400 font-semibold">Room 102A</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-700">$500.00</td>
                    <td className="px-8 py-5 text-slate-500 font-medium">Oct 05, 2026</td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <CheckCircle2 size={12} /> {t('paid')}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition opacity-0 group-hover:opacity-100">
                        <MoreHorizontal size={20} />
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold">AK</div>
                        <div>
                          <div className="font-bold text-slate-800 text-base">Amit Kumar</div>
                          <div className="text-xs text-slate-400 font-semibold">Room 205B</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-700">$500.00</td>
                    <td className="px-8 py-5 text-rose-500 font-bold">Oct 05, 2026</td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-600 border border-rose-100">
                        <AlertCircle size={12} /> {t('pending')}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="text-indigo-600 font-bold text-sm hover:underline">Log Payment</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'complaints') {
      const dummyComplaints = [
        { id: 'C-1042', title: 'Water Leak in Bathroom', desc: 'The shower head is leaking continuously causing a puddle.', room: '101A', time: 'Today, 09:15 AM', priority: 'Urgent', status: 'Open', daysUnresolved: 1, assignee: 'Ramesh (Plumbing)', eta: '2 Hours', hasImage: true },
        { id: 'C-1041', title: 'AC Not Working', desc: 'The air conditioning unit is making a loud noise and not cooling.', room: '205B', time: 'Yesterday, 10:30 AM', priority: 'Medium', status: 'Open', daysUnresolved: 2, assignee: 'Unassigned', eta: 'TBD', hasImage: false },
        { id: 'C-1039', title: 'Broken Window Lock', desc: 'The latch on the window near the bed is broken and won\'t shut securely.', room: '302', time: '3 days ago', priority: 'Urgent', status: 'Open', daysUnresolved: 3, assignee: 'Suresh (Carpentry)', eta: 'Tomorrow', hasImage: true },
        { id: 'C-1038', title: 'Wifi Slow', desc: 'Internet keeps disconnecting on my laptop during lectures.', room: '405', time: '3 days ago', priority: 'Low', status: 'Open', daysUnresolved: 3, assignee: 'IT Dept', eta: 'Tomorrow', hasImage: false },
        { id: 'C-1035', title: 'Fan Regulator Stuck', desc: 'Fan is stuck on full speed and the regulator knob broke off.', room: '102B', time: 'Last Week', priority: 'Low', status: 'Resolved', daysUnresolved: 0, assignee: 'Ramesh (Electrical)', eta: 'Resolved', hasImage: false },
      ];

      return (
        <div className="space-y-6 max-w-[85rem]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">{t('support_maintenance')}</h3>
              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                <p className="text-slate-500 font-medium">{t('support_desc')}</p>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                <span className="text-rose-600 bg-rose-50 border border-rose-100 font-extrabold px-2.5 py-1 rounded-lg text-xs flex items-center gap-1.5 shadow-[0_0_10px_rgba(225,29,72,0.1)]">
                  <AlertCircle size={14} className="animate-pulse" /> 2 unresolved for 3 days
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold rounded-xl transition shadow-sm">
                <Filter size={18} /> {t('filter')}
              </button>
              {role === 'resident' && (
                <button className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-md shadow-indigo-600/20">
                  <Plus size={18} /> {t('new_request')}
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {dummyComplaints.map(comp => {
              const isUrgent = comp.priority === 'Urgent';
              const isMedium = comp.priority === 'Medium';
              const isLow = comp.priority === 'Low';
              
              const priorityColorClass = isUrgent ? 'bg-rose-50 text-rose-600 border-rose-100' : isMedium ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-blue-50 text-blue-600 border-blue-100';
              const iconColorClass = isUrgent ? 'text-rose-500 bg-rose-100' : isMedium ? 'text-amber-500 bg-amber-100' : 'text-blue-500 bg-blue-100';

              return (
                <div key={comp.id} className={`bg-white rounded-[2rem] p-7 border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative overflow-hidden ${isUrgent && comp.status === 'Open' ? 'border-rose-100 hover:shadow-rose-500/10 hover:border-rose-300' : 'border-slate-100 hover:shadow-slate-200/50'}`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 -mr-10 -mt-10 rounded-full opacity-10 ${isUrgent ? 'bg-rose-500' : isMedium ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                  
                  <div className="flex justify-between items-start mb-5 relative">
                    <div className={`p-3.5 rounded-2xl ${iconColorClass}`}>
                      <AlertCircle size={24} />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider border shadow-sm ${priorityColorClass}`}>
                        {comp.priority} Priority
                      </span>
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-extrabold text-slate-800 mb-2 relative tracking-tight">{comp.title}</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed mb-6 flex-1 relative">{comp.desc}</p>
                  
                  <div className="pt-5 border-t border-slate-100 relative mt-auto">
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                        <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Assignee</p>
                        <p className={`text-xs font-bold truncate ${comp.assignee === 'Unassigned' ? 'text-amber-500' : 'text-slate-700'}`}>{comp.assignee}</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                        <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Est. Resolution</p>
                        <p className="text-xs font-bold text-slate-700 truncate">{comp.eta}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-md border border-slate-200">Room {comp.room}</span>
                        {comp.hasImage && <span className="text-indigo-500 bg-indigo-50 p-1 rounded-md border border-indigo-100" title="Image Attached"><Image size={14} /></span>}
                      </div>
                      <p className={`text-[10px] font-extrabold flex items-center gap-1.5 uppercase tracking-wider ${comp.daysUnresolved >= 3 && comp.status === 'Open' ? 'text-rose-500' : 'text-slate-400'}`}>
                        <Clock size={12} /> {comp.time}
                      </p>
                    </div>
                    
                    {(role === 'staff' || role === 'admin') && comp.status === 'Open' && (
                      <button className={`w-full py-3.5 rounded-xl font-bold transition shadow-sm border flex justify-center items-center gap-2 ${isUrgent ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-600 hover:text-white hover:border-rose-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-800'}`}>
                        <CheckCircle2 size={18} /> Resolve Issue
                      </button>
                    )}
                    {comp.status === 'Resolved' && (
                      <div className="w-full py-3.5 rounded-xl font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center gap-2">
                        <CheckCircle2 size={18} /> Resolved
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-slate-800/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 z-30 ${sidebarCollapsed ? 'w-24' : 'w-72'} bg-white border-r border-slate-200 transform transition-all duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col group`}>
        <div className={`h-20 flex items-center ${sidebarCollapsed ? 'justify-center' : 'px-8 justify-between'} border-b border-slate-100 shrink-0`}>
          <div className="flex items-center gap-3 text-indigo-600 font-extrabold text-2xl tracking-tight">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-md shadow-indigo-600/20">
              <Home size={22} />
            </div>
            {!sidebarCollapsed && <span>HostelFlow</span>}
          </div>
          {!sidebarCollapsed && (
            <button onClick={() => setSidebarCollapsed(true)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors hidden lg:block">
              <PanelLeftClose size={18} />
            </button>
          )}
        </div>

        {sidebarCollapsed && (
          <div className="flex justify-center mt-6 hidden lg:flex">
            <button onClick={() => setSidebarCollapsed(false)} className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors shadow-sm border border-slate-100">
              <PanelLeftOpen size={18} />
            </button>
          </div>
        )}

        <nav className="p-4 space-y-2.5 flex-1 overflow-y-auto mt-4">
          {role === 'admin' && (
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-3.5' : 'gap-4 px-5 py-4'} rounded-[1.25rem] font-bold transition-all relative overflow-hidden ${activeTab === 'dashboard' ? 'text-indigo-700 bg-indigo-50 border border-indigo-100/50 shadow-[0_0_20px_rgba(79,70,229,0.08)]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent'}`}>
              <div className={`p-2 rounded-xl transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}>
                <LayoutDashboard size={sidebarCollapsed ? 22 : 20} />
              </div>
              {!sidebarCollapsed && <span>{t('dashboard')}</span>}
            </button>
          )}
          {role === 'admin' && (
            <button onClick={() => setActiveTab('students')} className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-3.5' : 'gap-4 px-5 py-4'} rounded-[1.25rem] font-bold transition-all relative overflow-hidden ${activeTab === 'students' ? 'text-indigo-700 bg-indigo-50 border border-indigo-100/50 shadow-[0_0_20px_rgba(79,70,229,0.08)]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent'}`}>
              <div className={`p-2 rounded-xl transition-colors ${activeTab === 'students' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}>
                <Users size={sidebarCollapsed ? 22 : 20} />
              </div>
              {!sidebarCollapsed && <span>{t('students')}</span>}
            </button>
          )}
          <button onClick={() => setActiveTab('rooms')} className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-3.5' : 'gap-4 px-5 py-4'} rounded-[1.25rem] font-bold transition-all relative overflow-hidden ${activeTab === 'rooms' ? 'text-indigo-700 bg-indigo-50 border border-indigo-100/50 shadow-[0_0_20px_rgba(79,70,229,0.08)]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent'}`}>
            <div className={`p-2 rounded-xl transition-colors ${activeTab === 'rooms' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}>
              <Home size={sidebarCollapsed ? 22 : 20} />
            </div>
            {!sidebarCollapsed && <span>{t('rooms')}</span>}
          </button>
          <button onClick={() => setActiveTab('payments')} className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-3.5' : 'gap-4 px-5 py-4'} rounded-[1.25rem] font-bold transition-all relative overflow-hidden ${activeTab === 'payments' ? 'text-indigo-700 bg-indigo-50 border border-indigo-100/50 shadow-[0_0_20px_rgba(79,70,229,0.08)]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent'}`}>
            <div className={`p-2 rounded-xl transition-colors ${activeTab === 'payments' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}>
              <DollarSign size={sidebarCollapsed ? 22 : 20} />
            </div>
            {!sidebarCollapsed && <span>{t('payments')}</span>}
            {!sidebarCollapsed && activeTab !== 'payments' && (
              <div className="ml-auto bg-rose-100 text-rose-600 text-[10px] font-extrabold px-2.5 py-1 rounded-lg border border-rose-200">3</div>
            )}
          </button>
          <button onClick={() => setActiveTab('complaints')} className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-3.5' : 'gap-4 px-5 py-4'} rounded-[1.25rem] font-bold transition-all relative overflow-hidden ${activeTab === 'complaints' ? 'text-indigo-700 bg-indigo-50 border border-indigo-100/50 shadow-[0_0_20px_rgba(79,70,229,0.08)]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent'}`}>
            <div className={`relative p-2 rounded-xl transition-colors ${activeTab === 'complaints' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}>
              <AlertCircle size={sidebarCollapsed ? 22 : 20} />
              {sidebarCollapsed && activeTab !== 'complaints' && <span className="absolute top-0 right-0 w-3 h-3 bg-rose-500 border-2 border-white rounded-full"></span>}
            </div>
            {!sidebarCollapsed && <span>{t('complaints')}</span>}
            {!sidebarCollapsed && activeTab !== 'complaints' && (
              <div className="ml-auto bg-rose-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-sm shadow-rose-500/30">5</div>
            )}
          </button>
        </nav>
        
        <div className={`p-5 border-t border-slate-100 space-y-2 shrink-0 ${sidebarCollapsed ? 'flex flex-col items-center' : ''}`}>
          <button className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-3' : 'gap-4 px-4 py-3.5'} rounded-[1.25rem] font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all`}>
            <Settings size={20} />
            {!sidebarCollapsed && <span>{t('settings')}</span>}
          </button>
          
          <div className="h-px bg-slate-100 my-4 w-full"></div>
          
          {/* Admin Avatar Profile Area */}
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3 p-2 mt-2 rounded-[1.25rem] hover:bg-slate-50 transition cursor-pointer border border-transparent hover:border-slate-100 group">
              <div className="h-12 w-12 rounded-[1.1rem] bg-indigo-100 text-indigo-600 flex items-center justify-center font-extrabold uppercase shrink-0 shadow-sm border border-indigo-200">
                {role[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-extrabold text-slate-800 truncate capitalize">{role} User</p>
                <p className="text-xs font-semibold text-slate-400 truncate mt-0.5">admin@hostelflow.com</p>
              </div>
              <LogOut size={18} className="text-slate-300 group-hover:text-rose-500 transition-colors mr-1" />
            </div>
          ) : (
            <button className="h-12 w-12 rounded-[1.1rem] bg-indigo-100 text-indigo-600 flex items-center justify-center font-extrabold uppercase shrink-0 mt-2 hover:ring-2 hover:ring-indigo-500/50 transition shadow-sm border border-indigo-200">
              {role[0]}
            </button>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 flex items-center justify-between px-4 sm:px-8 bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40">
          <div className="flex items-center">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 -ml-2 mr-2 text-slate-600 hover:bg-slate-100 rounded-md">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight capitalize">{role} {t('workspace')}</h1>
          </div>
          <div className="flex items-center gap-5">
            {/* Language Selector Dropdown */}
            <div className="relative group">
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-bold transition border border-slate-200">
                <Globe size={16} className="text-indigo-600" />
                <span>{lang === 'en' ? 'English' : lang === 'hi' ? 'हिंदी' : 'తెలుగు'}</span>
                <ChevronDown size={16} className="text-slate-400" />
              </button>
              <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-xl shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="p-2 flex flex-col gap-1">
                  <button onClick={() => setLang('en')} className={`px-3 py-2 text-sm font-bold rounded-lg text-left ${lang === 'en' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>English</button>
                  <button onClick={() => setLang('hi')} className={`px-3 py-2 text-sm font-bold rounded-lg text-left ${lang === 'hi' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>हिंदी</button>
                  <button onClick={() => setLang('te')} className={`px-3 py-2 text-sm font-bold rounded-lg text-left ${lang === 'te' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>తెలుగు</button>
                </div>
              </div>
            </div>

            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-bold transition border border-slate-200">
              <MapPin size={16} className="text-indigo-600" />
              <span>Downtown Main</span>
            </button>
            <div className="relative hidden md:block z-50">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder={t('search')} 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="pl-10 pr-14 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition outline-none w-64" 
              />
              <div className="absolute right-2 top-2 flex items-center gap-1 pointer-events-none">
                <kbd className="px-1.5 py-0.5 bg-slate-200/50 text-slate-400 rounded text-[10px] font-extrabold border border-slate-200 font-sans shadow-sm">⌘</kbd>
                <kbd className="px-1.5 py-0.5 bg-slate-200/50 text-slate-400 rounded text-[10px] font-extrabold border border-slate-200 font-sans shadow-sm">K</kbd>
              </div>
              {showSuggestions && searchQuery.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 w-72 bg-white rounded-xl shadow-xl shadow-indigo-500/10 border border-slate-100 overflow-hidden z-50">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((item, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setActiveTab(item.id);
                          setSearchQuery('');
                          setShowSuggestions(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border-b border-slate-50 last:border-0 transition flex items-center justify-between group"
                      >
                        <div>
                          <div className="font-bold text-sm">{item.name}</div>
                          {item.type !== 'page' && <div className="text-[10px] font-semibold text-slate-400 mt-0.5 uppercase tracking-wider">{item.type} • {item.desc}</div>}
                        </div>
                        <ArrowRight size={14} className="text-indigo-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-4 text-sm text-slate-500 text-center font-medium">No matches found</div>
                  )}
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="hidden sm:block p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition border border-slate-200">
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notification Center */}
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition border border-slate-200">
                <Bell size={18} />
                <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-800"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 top-full mt-3 w-[22rem] bg-white rounded-[1.5rem] shadow-2xl border border-slate-100 overflow-hidden z-50 transform origin-top-right transition-all">
                  <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-extrabold text-slate-800">Notifications</h3>
                    <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition">Mark all read</button>
                  </div>
                  <div className="flex flex-col">
                    <div className="p-5 border-b border-slate-50 hover:bg-slate-50 transition cursor-pointer flex gap-4">
                      <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl shrink-0 h-min"><AlertCircle size={18} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">New complaint</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5 leading-relaxed">AC not working in Room 205B. Reported by Amit Kumar.</p>
                        <div className="flex gap-2 mt-2">
                          <button className="px-3 py-1.5 bg-indigo-600 text-white text-[10px] font-extrabold rounded-md hover:bg-indigo-700 transition shadow-sm uppercase tracking-wide">Resolve</button>
                          <button className="px-3 py-1.5 bg-slate-100 text-slate-700 text-[10px] font-extrabold rounded-md hover:bg-slate-200 transition border border-slate-200 uppercase tracking-wide">View Room</button>
                        </div>
                        <p className="text-[10px] font-extrabold text-slate-400 mt-2 uppercase tracking-wider">10 min ago</p>
                      </div>
                    </div>
                    <div className="p-5 border-b border-slate-50 hover:bg-slate-50 transition cursor-pointer flex gap-4">
                      <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl shrink-0 h-min"><DollarSign size={18} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">Rent overdue</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5 leading-relaxed">3 students have pending balances exceeding $400.</p>
                        <p className="text-[10px] font-extrabold text-slate-400 mt-2 uppercase tracking-wider">1 hour ago</p>
                      </div>
                    </div>
                    <div className="p-5 hover:bg-slate-50 transition cursor-pointer flex gap-4">
                      <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 h-min"><User size={18} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">New student added</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5 leading-relaxed">Rahul Sharma onboarded successfully to Room 101A.</p>
                        <p className="text-[10px] font-extrabold text-slate-400 mt-2 uppercase tracking-wider">2 hours ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border-t border-slate-100 bg-slate-50/50">
                    <button className="w-full py-2 text-sm font-bold text-slate-600 hover:text-slate-800 transition">View all activity</button>
                  </div>
                </div>
              )}
            </div>

            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 uppercase shrink-0">
              {role[0]}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 pb-28 sm:p-8 sm:pb-8">
          {renderContent()}
        </div>

        {/* Quick Add FAB */}
        {role === 'admin' && (
          <div className="fixed bottom-24 lg:bottom-8 right-6 z-40 group">
            <button className="h-14 w-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-[0_4px_20px_rgba(79,70,229,0.4)] hover:shadow-[0_8px_30px_rgba(79,70,229,0.6)] flex items-center justify-center transition-all duration-300 hover:scale-105">
              <Plus size={24} />
            </button>
            <div className="absolute bottom-full right-0 mb-4 flex flex-col gap-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-4 group-hover:translate-y-0">
              <button onClick={() => setShowAddModal(true)} className="flex items-center gap-3 justify-end group/btn">
                <span className="px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg shadow-md opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">Add Student</span>
                <div className="h-12 w-12 bg-white text-indigo-600 rounded-full shadow-md flex items-center justify-center hover:bg-indigo-50 border border-slate-100"><User size={20} /></div>
              </button>
              <button onClick={() => setActiveTab('payments')} className="flex items-center gap-3 justify-end group/btn">
                <span className="px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg shadow-md opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">Log Payment</span>
                <div className="h-12 w-12 bg-white text-emerald-600 rounded-full shadow-md flex items-center justify-center hover:bg-emerald-50 border border-slate-100"><DollarSign size={20} /></div>
              </button>
              <button onClick={() => setActiveTab('complaints')} className="flex items-center gap-3 justify-end group/btn">
                <span className="px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg shadow-md opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">New Complaint</span>
                <div className="h-12 w-12 bg-white text-rose-600 rounded-full shadow-md flex items-center justify-center hover:bg-rose-50 border border-slate-100"><AlertCircle size={20} /></div>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 px-2 py-2 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)] safe-area-pb">
        <button onClick={() => setActiveTab('dashboard')} className={`flex flex-col items-center p-2 rounded-xl transition flex-1 ${activeTab === 'dashboard' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
          <LayoutDashboard size={22} className={activeTab === 'dashboard' ? 'drop-shadow-[0_2px_8px_rgba(79,70,229,0.4)]' : ''} />
          <span className="text-[10px] font-extrabold mt-1">Home</span>
        </button>
        <button onClick={() => setActiveTab('students')} className={`flex flex-col items-center p-2 rounded-xl transition flex-1 ${activeTab === 'students' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
          <Users size={22} className={activeTab === 'students' ? 'drop-shadow-[0_2px_8px_rgba(79,70,229,0.4)]' : ''} />
          <span className="text-[10px] font-extrabold mt-1">Residents</span>
        </button>
        <button onClick={() => setActiveTab('payments')} className={`flex flex-col items-center p-2 rounded-xl transition flex-1 ${activeTab === 'payments' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
          <DollarSign size={22} className={activeTab === 'payments' ? 'drop-shadow-[0_2px_8px_rgba(79,70,229,0.4)]' : ''} />
          <span className="text-[10px] font-extrabold mt-1">Payments</span>
        </button>
        <button onClick={() => setActiveTab('complaints')} className={`flex flex-col items-center p-2 rounded-xl transition relative flex-1 ${activeTab === 'complaints' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
          <div className="relative">
            <AlertCircle size={22} className={activeTab === 'complaints' ? 'drop-shadow-[0_2px_8px_rgba(79,70,229,0.4)]' : ''} />
            {activeTab !== 'complaints' && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>}
          </div>
          <span className="text-[10px] font-extrabold mt-1">Issues</span>
        </button>
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="flex flex-col items-center p-2 rounded-xl transition flex-1 text-slate-400 hover:text-slate-600">
          {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
          <span className="text-[10px] font-extrabold mt-1">Theme</span>
        </button>
      </div>

      {/* Add Resident Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-extrabold text-slate-800">Add New Resident</h3>
                <p className="text-sm text-slate-500 font-medium mt-1">Enter details to register a new occupant.</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <input type="text" value={newResident.name} onChange={(e) => setNewResident({...newResident, name: e.target.value})} placeholder="e.g. Rohan Sharma" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition outline-none font-medium text-slate-700" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Contact Number</label>
                  <input type="tel" value={newResident.phone} onChange={(e) => setNewResident({...newResident, phone: e.target.value})} placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition outline-none font-medium text-slate-700" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Assign Room</label>
                  <select value={newResident.room} onChange={(e) => setNewResident({...newResident, room: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition outline-none font-medium text-slate-700 appearance-none">
                    <option value="">Select Room...</option>
                    <option value="101A">101A (2 Beds Available)</option>
                    <option value="105B">105B (1 Bed Available)</option>
                    <option value="203">203 (Empty)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-700">Aadhaar Card / ID Proof</label>
                <label className="mt-2 border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-indigo-50/50 hover:border-indigo-300 transition cursor-pointer group relative">
                  <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setNewResident({...newResident, aadharCardUrl: file.name});
                      }
                    }} 
                  />
                  <div className="p-4 bg-white rounded-full shadow-sm border border-slate-100 group-hover:scale-110 transition-transform mb-3">
                    <UploadCloud size={24} className="text-indigo-500" />
                  </div>
                  <p className="text-sm font-bold text-slate-700">
                    {newResident.aadharCardUrl && newResident.aadharCardUrl !== 'uploaded-path.pdf' 
                      ? newResident.aadharCardUrl 
                      : "Click to upload or drag & drop"}
                  </p>
                  <p className="text-xs text-slate-400 font-medium mt-1">SVG, PNG, JPG or PDF (max. 5MB)</p>
                </label>
              </div>
            </div>

            <div className="px-8 py-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition">
                Cancel
              </button>
              <button onClick={handleAddResident} disabled={!newResident.name || !newResident.phone || !newResident.room} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-600/20 transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <CheckCircle2 size={18} /> Register Resident
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resident Profile Modal */}
      {selectedResident && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setSelectedResident(null)}></div>
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-3xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
            
            <div className="px-8 pt-20 pb-6 relative z-10">
              <button onClick={() => setSelectedResident(null)} className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 text-white rounded-full transition backdrop-blur-sm">
                <X size={20} />
              </button>
              
              <div className="flex flex-col sm:flex-row gap-6 items-end sm:items-center">
                <img src={selectedResident.photo} alt={selectedResident.name} className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl bg-white" />
                <div className="flex-1">
                  <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight">{selectedResident.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">Room {selectedResident.room}</span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">{selectedResident.roomType}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${selectedResident.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
                      {selectedResident.status === 'Paid' ? 'Fees Cleared' : `${selectedResident.dueAmount} Due`}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-md shadow-indigo-600/20">
                    <Phone size={18} /> Contact
                  </button>
                  <button className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-xl transition border border-slate-200">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-8 overflow-y-auto bg-slate-50 flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Personal Details</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-slate-400">Phone Number</p>
                    <p className="text-sm font-bold text-slate-800">{selectedResident.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400">Email Address</p>
                    <p className="text-sm font-bold text-slate-800">{selectedResident.name.toLowerCase().replace(' ', '.')}@example.com</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400">Guardian Contact</p>
                    <p className="text-sm font-bold text-slate-800">+91 9998887776 (Father)</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Account Status</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-slate-400">Monthly Rent</p>
                    <p className="text-sm font-bold text-slate-800">$450 / month</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400">Last Payment</p>
                    <p className="text-sm font-bold text-emerald-600">May 1st, 2026</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400">Open Complaints</p>
                    <p className="text-sm font-bold text-rose-600">None</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
