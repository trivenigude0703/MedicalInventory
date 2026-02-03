import { Info, Github, Mail } from 'lucide-react';

const Help = () => {
    return (
        <div className="space-y-6 max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-800">Help & Support</h1>
            <p className="text-gray-600 text-lg">
                Welcome to the Medical Inventory Management System. <br/>
                This project is designed to help hospitals streamline their pharmacy operations.
            </p>

            <div className="bg-primary p-8 rounded-xl shadow-lg border border-primary/20 text-left mt-8 text-white">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-white">
                    <Info size={28} /> About This System
                </h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                    This detailed inventory system handles stock tracking, supplier management, sales records, and powerful reporting.
                    It was built using the MERN Stack (MongoDB, Express, React, Node.js) with Tailwind CSS for styling.
                </p>

                <h4 className="text-xl font-bold mb-3 text-white">Tech Stack:</h4>
                <ul className="list-disc list-inside space-y-2 text-white/80 mb-8">
                    <li>React.js (Vite)</li>
                    <li>Tailwind CSS</li>
                    <li>Node.js & Express</li>
                    <li>MongoDB & Mongoose</li>
                    <li>Recharts for Analytics</li>
                </ul>

                <h4 className="text-xl font-bold mb-3 text-white">Developer Contact:</h4>
                <div className="flex gap-4">
                    <a href="#" className="flex items-center gap-2 text-white/80 hover:text-white transition">
                        <Github size={20} /> GitHub
                    </a>
                    <a href="#" className="flex items-center gap-2 text-white/80 hover:text-white transition">
                        <Mail size={20} /> Email Support
                    </a>
                </div>
            </div>

            <div className="text-gray-400 text-sm mt-8">
                Version 1.0.0 | © 2024 Medical Inventory System
            </div>
        </div>
    );
};

export default Help;