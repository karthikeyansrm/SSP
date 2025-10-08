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
    <header className="bg-[#6A0DAD] text-white py-4 px-6 shadow-lg">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center text-[#6A0DAD] font-bold">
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
              className={`py-2 px-4 text-sm font-medium transition-colors duration-200 border-b-2 ${
                activeTab === tab.id
                  ? 'text-[#FFD700] border-[#FFD700]'
                  : 'text-white border-transparent hover:text-[#FFD700] hover:border-[#FFD700]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-2 text-white hover:text-[#FFD700] hover:bg-[#5A0B8F]">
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