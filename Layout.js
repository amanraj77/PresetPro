
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, CreditCard, BarChart3, Users, Settings, Sparkles } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.includes('/admin');

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white">
        <style>{`
          :root {
            --primary-gold: #f59e0b;
            --primary-orange: #fb923c;
            --dark-bg: #0a0a0a;
            --dark-card: #1a1a1a;
            --dark-border: #2a2a2a;
          }
          
          * {
            scrollbar-width: thin;
            scrollbar-color: var(--primary-gold) var(--dark-bg);
          }
          
          *::-webkit-scrollbar {
            width: 6px;
            height: 6px;
          }
          
          *::-webkit-scrollbar-track {
            background: var(--dark-bg);
          }
          
          *::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, var(--primary-gold), var(--primary-orange));
            border-radius: 3px;
          }
          
          .brand-gradient {
            background: linear-gradient(135deg, #f59e0b, #fb923c);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `}</style>

        <div className="flex">
          <aside className="w-64 bg-zinc-900 border-r border-zinc-800 min-h-screen">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="text-black font-bold text-lg w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg brand-gradient">PresetPro</h2>
                  <p className="text-zinc-400 text-sm">Admin Panel</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link 
                  to={createPageUrl("AdminDashboard")}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    location.pathname === createPageUrl("AdminDashboard") 
                      ? 'bg-amber-500/20 text-amber-400 shadow-lg' 
                      : 'text-zinc-300 hover:bg-zinc-800'
                  }`}
                >
                  <BarChart3 className="w-5 h-5" />
                  Dashboard
                </Link>
                <Link 
                  to={createPageUrl("AdminCustomers")}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    location.pathname === createPageUrl("AdminCustomers") 
                      ? 'bg-amber-500/20 text-amber-400 shadow-lg' 
                      : 'text-zinc-300 hover:bg-zinc-800'
                  }`}
                >
                  <Users className="w-5 h-5" />
                  Customers
                </Link>
                <Link 
                  to={createPageUrl("Home")}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-zinc-800 transition-colors"
                >
                  <Home className="w-5 h-5" />
                  View Store
                </Link>
              </nav>
            </div>
          </aside>

          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden public-layout-wrapper">
      <style>{`
        :root {
          --primary-gold: #f59e0b;
          --primary-orange: #fb923c;
          --dark-bg: #0a0a0a;
          --dark-card: #1a1a1a;
          --dark-border: #2a2a2a;
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: var(--primary-gold) var(--dark-bg);
        }
        
        *::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        
        *::-webkit-scrollbar-track {
          background: var(--dark-bg);
        }
        
        *::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, var(--primary-gold), var(--primary-orange));
          border-radius: 3px;
        }
        
        .brand-gradient {
          background: linear-gradient(135deg, #f59e0b, #fb923c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .cinematic-bg {
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%);
        }
        
        .hero-glow {
          background: radial-gradient(circle at center, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
        }
        
        .floating-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite alternate;
        }
        
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 20px rgba(245, 158, 11, 0.3); }
          100% { box-shadow: 0 0 40px rgba(245, 158, 11, 0.6), 0 0 60px rgba(245, 158, 11, 0.3); }
        }
        
        /* === COOL BACKGROUND EFFECT === */
        .public-layout-wrapper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(800px circle at var(--x) var(--y), rgba(245, 158, 11, 0.08), transparent 40%);
          will-change: transform;
          animation: coolBackground 20s linear infinite;
          pointer-events: none;
        }

        @keyframes coolBackground {
          0% {
            --x: 0%;
            --y: 20%;
            opacity: 0.7;
          }
          25% {
            --y: 80%;
            opacity: 0.5;
          }
          50% {
            --x: 100%;
            --y: 60%;
            opacity: 0.8;
          }
          75% {
            --y: 10%;
            opacity: 0.4;
          }
          100% {
            --x: 0%;
            --y: 20%;
            opacity: 0.7;
          }
        }
      `}</style>
      {children}
    </div>
  );
}