import React, { useState } from 'react';
import { GraduationCap, Briefcase, IdCard, Award, Edit3, Plus } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { studentData } from '../data/mockData';

const ProfileHeroEdit = ({ onEditClick }) => {
  const quickEditSections = [
    {
      id: 'education',
      label: 'Education',
      icon: Award,
      color: 'bg-blue-100 text-blue-700 hover:bg-blue-200'
    },
    {
      id: 'training', 
      label: 'Training',
      icon: GraduationCap,
      color: 'bg-green-100 text-green-700 hover:bg-green-200'
    },
    {
      id: 'experience',
      label: 'Experience', 
      icon: Briefcase,
      color: 'bg-purple-100 text-purple-700 hover:bg-purple-200'
    },
    {
      id: 'softSkills',
      label: 'Soft Skills',
      icon: Plus,
      color: 'bg-orange-100 text-orange-700 hover:bg-orange-200'
    },
    {
      id: 'technicalSkills',
      label: 'Technical',
      icon: Plus,
      color: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <Card className="bg-gradient-to-br from-amber-50 to-yellow-100 border-0 shadow-2xl rounded-2xl border-t-4 border-t-amber-400">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              
              {/* Left Column - Profile Info */}
              <div className="space-y-6">
                {/* Profile Icon with Badge */}
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-amber-400 rounded-full border-2 border-white flex items-center justify-center shadow-md">
                      <Award className="w-3 h-3 text-indigo-700" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Sarah Johnson</h1>
                  </div>
                </div>

                {/* University and Student ID */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Briefcase className="w-4 h-4" />
                    <span className="font-medium">Stanford University</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <IdCard className="w-4 h-4" />
                    <span>Student ID: SU2024-8421</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-gradient-to-r from-indigo-100 to-purple-100 hover:from-indigo-200 hover:to-purple-200 text-indigo-700 border-0 px-4 py-2 text-sm font-medium rounded-full shadow-sm">
                    Computer Science
                  </Badge>
                  <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 text-purple-700 border-0 px-4 py-2 text-sm font-medium rounded-full shadow-sm">
                    Class of 2025
                  </Badge>
                </div>

                {/* Removed Quick Edit Buttons Section */}
              </div>

              {/* Right Column - QR Code and Score */}
              <div className="space-y-6">
                
                {/* QR Code Card */}
                <Card className="bg-gradient-to-br from-indigo-100 to-blue-100 border-0 rounded-xl shadow-lg border-t-2 border-t-indigo-400">
                  <CardContent className="p-6 text-center">
                    <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center shadow-md">
                      <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded grid grid-cols-5 gap-px p-1">
                        {[...Array(25)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`bg-white ${Math.random() > 0.3 ? 'opacity-100' : 'opacity-0'} rounded-sm`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-indigo-700 font-semibold">
                      PASSPORT-ID: SP-2024-8421
                    </p>
                  </CardContent>
                </Card>

                {/* Employability Score */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900">Employability Score</h3>
                    <span className="text-2xl font-bold text-indigo-600">78%</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="relative">
                      <Progress 
                        value={78} 
                        className="h-4 bg-gray-300 rounded-full overflow-hidden"
                      />
                      <div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 rounded-full transition-all duration-300 shadow-sm"
                        style={{ width: '78%' }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 font-medium">
                      <span>Beginner</span>
                      <span>Expert</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfileHeroEdit;