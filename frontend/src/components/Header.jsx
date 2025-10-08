import React, { useState } from 'react';
import { User, ChevronDown, LogOut, Settings, Edit3 } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const Header = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'skills', label: 'My Skills' },
    { id: 'training', label: 'My Training' },
    { id: 'experience', label: 'My Experience' },
    { id: 'opportunities', label: 'Opportunities' },
    { id: 'share', label: 'Share Passport' }
  ];

  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white py-4 px-6 shadow-xl">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center text-indigo-700 font-bold shadow-md">
            SP
          </div>
          <span className="text-xl font-bold">Skill Passport</span>
        </div>

        {/* Center Tabs */}
        <nav className="hidden md:flex items-center space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-4 text-sm font-medium transition-all duration-200 border-b-2 rounded-t-lg ${
                activeTab === tab.id
                  ? 'text-amber-300 border-amber-300 bg-white/10'
                  : 'text-white border-transparent hover:text-amber-300 hover:border-amber-300 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-2 text-white hover:text-amber-300 hover:bg-white/10 rounded-lg">
              <User className="w-5 h-5" />
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem 
              onClick={() => setActiveTab('profile')}
              className="cursor-pointer"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;