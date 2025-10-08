import React from 'react';
import { GraduationCap, Briefcase, IdCard, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { studentData } from '../data/mockData';

const HeroSection = () => {
  return (
    <div className="bg-[#DEC8FE] py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <Card className="bg-gradient-to-br from-yellow-100 to-yellow-200 border-0 shadow-xl rounded-2xl">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              
              {/* Left Column - Profile Info */}
              <div className="space-y-6">
                {/* Profile Icon with Badge */}
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#6A0DAD] to-[#FFD700] flex items-center justify-center">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#FFD700] rounded-full border-2 border-white flex items-center justify-center">
                      <Award className="w-3 h-3 text-[#6A0DAD]" />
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
                  <Badge className="bg-[#DEC8FE] hover:bg-[#DEC8FE] text-[#6A0DAD] border-0 px-4 py-2 text-sm font-medium rounded-full">
                    Computer Science
                  </Badge>
                  <Badge className="bg-[#DEC8FE] hover:bg-[#DEC8FE] text-[#6A0DAD] border-0 px-4 py-2 text-sm font-medium rounded-full">
                    Class of 2025
                  </Badge>
                </div>
              </div>

              {/* Right Column - QR Code and Score */}
              <div className="space-y-6">
                
                {/* QR Code Card */}
                <Card className="bg-gradient-to-br from-purple-100 to-purple-200 border-0 rounded-xl">
                  <CardContent className="p-6 text-center">
                    <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <div className="w-20 h-20 bg-[#6A0DAD] rounded grid grid-cols-5 gap-px p-1">
                        {[...Array(25)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`bg-white ${Math.random() > 0.3 ? 'opacity-100' : 'opacity-0'} rounded-sm`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">
                      PASSPORT-ID: SP-2024-8421
                    </p>
                  </CardContent>
                </Card>

                {/* Employability Score */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900">Employability Score</h3>
                    <span className="text-2xl font-bold text-[#6A0DAD]">78%</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="relative">
                      <Progress 
                        value={78} 
                        className="h-4 bg-gray-300 rounded-full overflow-hidden"
                      />
                      <div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#6A0DAD] to-[#FFD700] rounded-full transition-all duration-300"
                        style={{ width: '78%' }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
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

export default HeroSection;