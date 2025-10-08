import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { studentData } from '../data/mockData';

const HeroSection = () => {
  return (
    <div className="bg-[#DEC8FE] py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <Card className="bg-white border-2 border-[#FFD700] shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              {/* Left Side - Profile Info */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="relative mb-4">
                  <img
                    src={studentData.photo}
                    alt={studentData.name}
                    className="w-32 h-32 rounded-full border-4 border-[#FFD700] object-cover"
                  />
                  {studentData.verified && (
                    <div className="absolute -bottom-2 -right-2 bg-[#28A745] rounded-full p-1">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
                
                <h1 className="text-2xl font-bold text-[#2E004F] mb-2">{studentData.name}</h1>
                <p className="text-[#6A0DAD] font-medium mb-2">{studentData.university}</p>
                <p className="text-gray-600 mb-3">{studentData.department}</p>
                
                {studentData.verified && (
                  <Badge className="bg-[#28A745] hover:bg-[#28A745] text-white mb-4">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <Star className="w-4 h-4 mr-1" />
                    Verified Student
                  </Badge>
                )}
              </div>

              {/* Right Side - Digital Passport Card */}
              <div className="flex-1 max-w-md">
                <Card className="bg-gradient-to-br from-[#6A0DAD] to-[#5A0B8F] text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-bold mb-1">Digital Passport</h3>
                        <p className="text-[#FFD700] font-medium">ID: {studentData.passportId}</p>
                      </div>
                      <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                        <div className="w-12 h-12 bg-black rounded grid grid-cols-3 gap-px">
                          {[...Array(9)].map((_, i) => (
                            <div key={i} className={`bg-white ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`} />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-[#FFD700] text-sm mb-1">Employability Score</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <Progress 
                              value={studentData.employabilityScore} 
                              className="h-3 bg-[#5A0B8F] border border-[#FFD700]"
                            />
                          </div>
                          <span className="text-[#FFD700] font-bold text-lg">
                            {studentData.employabilityScore}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-300">CGPA</p>
                          <p className="font-bold text-[#FFD700]">{studentData.cgpa}</p>
                        </div>
                        <div>
                          <p className="text-gray-300">Graduation</p>
                          <p className="font-bold text-[#FFD700]">{studentData.yearOfPassing}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HeroSection;