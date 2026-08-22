import React from 'react';
import { Check, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import { AuthPageProps } from '../types';
import { LOCAL_IMAGES } from '../data/localImages';

const AuthPage: React.FC<AuthPageProps> = ({
  authMode,
  setAuthMode,
  fullName,
  setFullName,
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  isAuthSubmitted,
  setIsAuthSubmitted,
  handleAuthSubmit,
  setActiveTab
}) => {
  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto min-h-screen">
      {/* DEDICATED AUTH TOP HEADER BAR */}
      <div className="w-full bg-white border-b border-gray-100 px-6 sm:px-12 py-4 flex items-center justify-between shrink-0 shadow-xs">
        <button
          onClick={() => {
            setActiveTab('vault');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group text-left"
        >
          <div className="w-9 h-9 rounded-full bg-[#181c22] text-white flex items-center justify-center font-bold text-sm tracking-tighter group-hover:scale-105 transition-transform">
            S
          </div>
          <div>
            <span className="font-bold text-base text-[#181c22] tracking-wider uppercase block leading-none">
              SEPATU<span className="font-light text-[#747875]">ku</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-amber-800 font-bold block mt-0.5">
              Authentication Portal
            </span>
          </div>
        </button>

        <button
          onClick={() => {
            setActiveTab('vault');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 text-xs font-bold uppercase tracking-wider text-gray-800 hover:bg-[#181c22] hover:text-white hover:border-[#181c22] transition-all cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Store</span>
        </button>
      </div>

      {/* FULL-SCREEN SLIDING SPLIT-SCREEN CONTENT */}
      <div className="flex-1 w-full flex flex-col md:flex-row bg-white relative overflow-hidden">
        {/* EDITORIAL IMAGE PANEL */}
        <div
          className={`w-full md:w-1/2 relative bg-[#1c1b1b] min-h-[40vh] md:min-h-full transition-transform duration-700 ease-in-out z-10 ${
            authMode === 'signup' ? 'md:translate-x-full' : 'md:translate-x-0'
          }`}
        >
          <img
            src={LOCAL_IMAGES.sepatuAirone}
            alt="Maison Edition 2026"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              authMode === 'signin' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <img
            src={LOCAL_IMAGES.boxShoes}
            alt="Porto Workshop Shoemaker"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              authMode === 'signup' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

          <div className="absolute inset-0 p-8 sm:p-14 lg:p-20 flex flex-col justify-end z-20 text-white space-y-4">
            <span className="inline-block text-xs uppercase tracking-widest text-amber-200 font-bold bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 w-fit">
              {authMode === 'signin' ? 'Maison Edition 2026' : 'Porto Workshop'}
            </span>
            <h2 className="editorial-italic text-3xl sm:text-5xl text-white font-light leading-tight">
              {authMode === 'signin'
                ? 'Artisanal Craftsmanship & Timeless Silhouette'
                : 'Bespoke Motion — Handcrafted in Porto'}
            </h2>
            <p className="text-sm text-gray-300 font-dmsans max-w-md leading-relaxed">
              {authMode === 'signin'
                ? 'Sign in to access your collector tier, private vault allocations, and bespoke serial certificates.'
                : 'Join the SEPATUku Atelier Club for priority notifications and exclusive archival access.'}
            </p>
          </div>
        </div>

        {/* FORM PANEL CONTAINER */}
        <div
          className={`w-full md:w-1/2 bg-white flex flex-col justify-center p-8 sm:p-14 lg:p-20 min-h-[60vh] md:min-h-full transition-transform duration-700 ease-in-out z-20 ${
            authMode === 'signup' ? 'md:-translate-x-full' : 'md:translate-x-0'
          }`}
        >
          <div className="my-auto max-w-lg w-full mx-auto">
            {/* Switcher Toggle Bar */}
            <div className="flex bg-[#f1edec] p-1.5 rounded-full mb-8 border border-[#e5e2e1] w-fit mx-auto sm:mx-0">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setIsAuthSubmitted(false);
                }}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  authMode === 'signin' ? 'bg-[#181c22] text-white shadow-xs' : 'text-[#747875] hover:text-black'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setIsAuthSubmitted(false);
                }}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  authMode === 'signup' ? 'bg-[#181c22] text-white shadow-xs' : 'text-[#747875] hover:text-black'
                }`}
              >
                Create Account
              </button>
            </div>

            {isAuthSubmitted ? (
              <div className="text-left animate-in fade-in duration-500">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 ring-4 ring-emerald-100">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-3xl text-gray-900 mb-2">
                  {authMode === 'signin' ? 'Welcome Back' : 'Welcome to the Club'}
                </h2>
                <p className="font-dmsans text-xs text-gray-500 mb-6">
                  {authMode === 'signin'
                    ? `Signed in as ${email || 'collector@sepatuku.com'}. Accessing your user dashboard...`
                    : `Account created for ${fullName || 'Collector'}. Accessing your user dashboard...`}
                </p>
                <button
                  onClick={() => {
                    setActiveTab('dashboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="py-3.5 px-8 rounded-full bg-[#181c22] text-white text-xs uppercase tracking-widest font-bold cursor-pointer hover:bg-black transition-colors"
                >
                  Proceed to User Dashboard
                </button>
              </div>
            ) : authMode === 'signin' ? (
              <div className="animate-in fade-in duration-300">
                <h1 className="font-bold text-3xl text-gray-900 tracking-tight mb-2">
                  Welcome to <span className="font-extrabold">SEPATUku</span>
                </h1>
                <p className="font-dmsans text-xs text-gray-500 mb-8">
                  Enter your credentials to access your private vault allocation.
                </p>

                <form onSubmit={handleAuthSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="collector@domain.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#181c22]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider">Password</label>
                      <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[10px] text-gray-500 hover:text-black underline">Forgot?</a>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#181c22] pr-10"
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 text-gray-400">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input type="checkbox" id="remember" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="rounded text-black" />
                    <label htmlFor="remember" className="text-xs text-gray-600">Remember this session</label>
                  </div>

                  <button type="submit" className="w-full py-4 rounded-full bg-[#181c22] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md">
                    <span>Sign In &amp; Route to Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-6">
                  Don't have an account?{' '}
                  <button onClick={() => setAuthMode('signup')} className="font-bold text-black underline cursor-pointer">
                    Create an account
                  </button>
                </p>
              </div>
            ) : (
              <div className="animate-in fade-in duration-300">
                <h1 className="font-bold text-3xl text-gray-900 tracking-tight mb-2">
                  Join the SEPATUku <i className="editorial-italic font-normal">Club</i>
                </h1>
                <p className="font-dmsans text-xs text-gray-500 mb-8">
                  Create an account for artisanal excellence and private vault drops.
                </p>

                <form onSubmit={handleAuthSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alessandro Vance"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#181c22]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="collector@domain.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#181c22]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2">Create Password</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#181c22]"
                    />
                  </div>

                  <button type="submit" className="w-full py-4 rounded-full bg-[#181c22] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md">
                    <span>Create Account &amp; Access Drops</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-6">
                  Already a member?{' '}
                  <button onClick={() => setAuthMode('signin')} className="font-bold text-black underline cursor-pointer">
                    Sign in here
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
