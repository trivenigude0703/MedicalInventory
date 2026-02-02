import { Link } from 'react-router-dom';
import { 
    Activity, 
    ShieldCheck, 
    TrendingUp, 
    Package, 
    Clock, 
    Search, 
    BarChart2, 
    CheckCircle,
    ArrowRight,
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Linkedin
} from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-primary to-teal-900 text-white font-sans selection:bg-teal-500 selection:text-white">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-black/10 border-b border-white/10 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/10 p-2 rounded-lg border border-white/20">
                                <Activity className="text-white h-6 w-6" />
                            </div>
                            <span className="text-2xl font-bold text-white">
                                MedInventory
                            </span>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <Link to="/login" className="px-5 py-2.5 text-white font-semibold hover:text-teal-200 transition-colors">
                                Login
                            </Link>
                            <Link to="/register" className="px-5 py-2.5 rounded-full bg-white text-primary hover:bg-gray-100 font-bold shadow-lg shadow-black/10 transition-all hover:scale-105">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent -z-10" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-teal-100 font-semibold text-sm mb-8 animate-fade-in-up">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
                        </span>
                        v2.0 Now Available
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 max-w-4xl mx-auto leading-tight animate-fade-in-up delay-100 drop-shadow-sm">
                        Inventory Management <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-white">
                            Reimagined for Healthcare
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-teal-100 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                        Stop worrying about stockouts and expiry dates. Automate your pharmacy operations with AI-driven insights and real-time tracking.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
                        <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-white text-primary text-lg font-bold rounded-xl shadow-xl shadow-black/20 hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                            Start Free Trial <ArrowRight className="h-5 w-5" />
                        </Link>
                        <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-transparent text-white text-lg font-bold rounded-xl border border-white/30 hover:bg-white/10 hover:border-white transition-all flex items-center justify-center">
                            View Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-10 border-y border-white/10 bg-black/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Active Hospitals", value: "500+", icon: <Activity className="h-6 w-6 text-teal-300" /> },
                            { label: "Medicines Tracked", value: "2M+", icon: <Package className="h-6 w-6 text-blue-300" /> },
                            { label: "Uptime Guarantee", value: "99.9%", icon: <ShieldCheck className="h-6 w-6 text-green-300" /> },
                            { label: "Countries Served", value: "25+", icon: <MapPin className="h-6 w-6 text-purple-300" /> }
                        ].map((stat, idx) => (
                            <div key={idx} className="flex flex-col items-center justify-center text-center group">
                                <div className="mb-3 p-3 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors border border-white/10">
                                    {stat.icon}
                                </div>
                                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                <div className="text-sm font-medium text-teal-200 uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Features Section */}
            <section id="features" className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-teal-300 font-semibold tracking-wide uppercase text-sm mb-3">Core Capabilities</h2>
                        <h3 className="text-4xl font-bold text-white mb-4">Everything you need to run a modern pharmacy</h3>
                        <p className="text-xl text-teal-100 max-w-2xl mx-auto">Powerful features built specifically for the unique workflows of medical inventory management.</p>
                    </div>

                    {/* Feature 1: Real-time Tracking */}
                    <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
                        <div className="w-full md:w-1/2">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 min-h-[400px] flex items-center justify-center p-8">
                                {/* Abstract UI Placeholder */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
                                <div className="relative w-full max-w-sm bg-white/10 rounded-xl shadow-lg p-6 border border-white/20">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="h-2 w-24 bg-white/20 rounded"></div>
                                        <div className="h-8 w-8 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-300"><Search size={16}/></div>
                                    </div>
                                    <div className="space-y-4">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="flex items-center gap-4">
                                                <div className="h-10 w-10 bg-white/10 rounded-lg"></div>
                                                <div className="flex-1">
                                                    <div className="h-2 w-32 bg-white/20 rounded mb-2"></div>
                                                    <div className="h-2 w-16 bg-white/10 rounded"></div>
                                                </div>
                                                <div className="h-6 w-12 bg-green-500/20 rounded-full"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 md:pl-10">
                            <div className="p-3 bg-white/10 border border-white/20 rounded-lg w-fit text-blue-300 mb-6"><Activity size={24} /></div>
                            <h3 className="text-3xl font-bold text-white mb-4">Real-time Inventory Tracking</h3>
                            <p className="text-lg text-teal-100 mb-6 leading-relaxed">
                                Never lose track of a single pill. Our system updates instantly across all devices whenever stock is added, dispensed, or moved.
                            </p>
                            <ul className="space-y-3">
                                {["Live stock level updates", "Multi-location support", "Batch number tracking", "Low stock alerts"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-teal-50">
                                        <CheckCircle className="h-5 w-5 text-green-400" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Feature 2: Analytics - Flipped */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-24">
                        <div className="w-full md:w-1/2">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 min-h-[400px] flex items-center justify-center p-8">
                                <div className="absolute inset-0 bg-gradient-to-bl from-teal-500/10 to-green-500/10"></div>
                                {/* Chart UI Placeholder */}
                                <div className="relative w-full max-w-sm bg-white/10 rounded-xl shadow-lg p-6 border border-white/20">
                                    <div className="flex justify-between items-end h-32 gap-2 mt-4 px-2">
                                        {[40, 70, 45, 90, 60, 85].map((h, i) => (
                                            <div key={i} className="w-full bg-teal-400 rounded-t-sm opacity-80" style={{ height: `${h}%` }}></div>
                                        ))}
                                    </div>
                                    <div className="mt-4 flex justify-between text-xs text-white/50">
                                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 md:pr-10">
                            <div className="p-3 bg-white/10 border border-white/20 rounded-lg w-fit text-teal-300 mb-6"><BarChart2 size={24} /></div>
                            <h3 className="text-3xl font-bold text-white mb-4">Actionable Analytics</h3>
                            <p className="text-lg text-teal-100 mb-6 leading-relaxed">
                                Make data-driven decisions with our comprehensive reporting dashboard. Visualize trends, identify wastage, and optimize procurement.
                            </p>
                            <ul className="space-y-3">
                                {["Usage trends analysis", "Cost per patient reports", "Expiry risk forecasting", "Supplier performance sizing"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-teal-50">
                                        <CheckCircle className="h-5 w-5 text-green-400" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Feature 3: Expiry Management */}
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/2">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 min-h-[400px] flex items-center justify-center p-8">
                                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-orange-500/10"></div>
                                <div className="relative w-full max-w-sm bg-white/10 rounded-xl shadow-lg p-6 border border-white/20">
                                    <div className="space-y-3">
                                        {[1, 2].map((i) => (
                                            <div key={i} className="flex items-start gap-3 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                                                <div className="mt-1"><Clock className="h-4 w-4 text-red-400" /></div>
                                                <div>
                                                    <div className="text-sm font-semibold text-white">Expiring Soon</div>
                                                    <div className="text-xs text-white/60">Amoxicillin Batch #492 - 15 Days left</div>
                                                </div>
                                            </div>
                                        ))}
                                        {[3].map((i) => (
                                            <div key={i} className="flex items-start gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                                                <div className="mt-1"><CheckCircle className="h-4 w-4 text-green-400" /></div>
                                                <div>
                                                    <div className="text-sm font-semibold text-white">Stock Updated</div>
                                                    <div className="text-xs text-white/60">Paracetamol newly added to inventory.</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 md:pl-10">
                            <div className="p-3 bg-white/10 border border-white/20 rounded-lg w-fit text-amber-300 mb-6"><ShieldCheck size={24} /></div>
                            <h3 className="text-3xl font-bold text-white mb-4">Proactive Expiry Management</h3>
                            <p className="text-lg text-teal-100 mb-6 leading-relaxed">
                                Reduce wastage by up to 40%. Our intelligent system notifies you well in advance of expiry dates so you can use or return stock in time.
                            </p>
                            <ul className="space-y-3">
                                {["Automated email alerts", "First-In-First-Out (FIFO) logic", "Return management", "Disposal tracking"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-teal-50">
                                        <CheckCircle className="h-5 w-5 text-green-400" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Inventory Capabilities Grid */}
            <section id="solutions" className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white mb-4">Manage Any Medical Asset</h2>
                        <p className="text-xl text-teal-100">From controlled substances to surgical equipment, we handle it all.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                         {[
                            { title: "Pharmaceuticals", desc: "Track tablets, syrups, and injections with precise batch control.", icon: <Package className="h-8 w-8 text-blue-300"/> },
                            { title: "Surgical Supplies", desc: "Manage fast-moving consumables like gloves, masks, and syringes.", icon: <Activity className="h-8 w-8 text-teal-300"/> },
                            { title: "Capital Equipments", desc: "Track maintenance schedules and locations for expensive machinery.", icon: <TrendingUp className="h-8 w-8 text-purple-300"/> },
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 rounded-2xl border border-white/20 bg-white/10 shadow-lg hover:shadow-xl hover:bg-white/15 transition-all duration-300 group">
                                <div className="mb-6 bg-white/10 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                                <p className="text-teal-100 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white/5 border-y border-white/10 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to modernize your pharmacy?</h2>
                    <p className="text-xl text-teal-100 mb-10">Join 500+ healthcare providers who trust MedInventory for their daily operations.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/register" className="px-10 py-5 bg-white text-primary text-xl font-bold rounded-xl shadow-2xl hover:bg-gray-100 transition-colors">
                            Get Started Free
                        </Link>
                        <button className="px-10 py-5 bg-transparent border-2 border-white text-white text-xl font-bold rounded-xl hover:bg-white/10 transition-colors">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black/40 text-gray-300 py-16 border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                <Activity className="text-white h-8 w-8" />
                                <span className="text-2xl font-bold text-white">MedInventory</span>
                            </div>
                            <p className="text-gray-400 mb-6">
                                Complete inventory management solution designed specifically for modern healthcare facilities.
                            </p>
                            <div className="flex space-x-4">
                                <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"><Facebook size={20}/></div>
                                <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"><Twitter size={20}/></div>
                                <div className="p-2 bg-white/5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"><Linkedin size={20}/></div>
                            </div>
                        </div>
                        
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6">Product</h4>
                            <ul className="space-y-4">
                                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Reviews</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6">Company</h4>
                            <ul className="space-y-4">
                                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6">Contact</h4>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3"><Mail size={16}/> support@medinventory.com</li>
                                <li className="flex items-center gap-3"><Phone size={16}/> +1 (555) 123-4567</li>
                                <li className="flex items-center gap-3"><MapPin size={16}/> 123 Healthcare Ave, NY</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">© 2024 MedInventory Inc. All rights reserved.</p>
                        <div className="flex gap-8 text-sm text-gray-500">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;