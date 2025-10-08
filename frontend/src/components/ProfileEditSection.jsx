import React, { useState } from 'react';
import { Edit3, BookOpen, Code, Briefcase, MessageCircle, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import {
  EducationEditModal,
  TrainingEditModal,
  ExperienceEditModal,
  SkillsEditModal
} from './ProfileEditModals';
import {
  educationData,
  trainingData,
  experienceData,
  technicalSkills,
  softSkills
} from '../data/mockData';

const ProfileEditSection = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [userData, setUserData] = useState({
    education: educationData,
    training: trainingData,
    experience: experienceData,
    technicalSkills: technicalSkills,
    softSkills: softSkills
  });

  const handleSave = (section, data) => {
    setUserData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const editSections = [
    {
      id: 'education',
      title: 'My Education',
      icon: Award,
      description: 'Manage your academic qualifications',
      color: 'bg-blue-50 text-blue-700',
      data: userData.education
    },
    {
      id: 'training',
      title: 'My Training',
      icon: BookOpen,
      description: 'Add courses and certifications',
      color: 'bg-green-50 text-green-700',
      data: userData.training
    },
    {
      id: 'experience',
      title: 'My Experience',
      icon: Briefcase,
      description: 'Add internships and work experience',
      color: 'bg-purple-50 text-purple-700',
      data: userData.experience
    },
    {
      id: 'softSkills',
      title: 'My Soft Skills',
      icon: MessageCircle,
      description: 'Languages and communication skills',
      color: 'bg-orange-50 text-orange-700',
      data: userData.softSkills
    },
    {
      id: 'technicalSkills',
      title: 'My Skills (Technical)',
      icon: Code,
      description: 'Programming languages and technical skills',
      color: 'bg-indigo-50 text-indigo-700',
      data: userData.technicalSkills
    }
  ];

  return (
    <div className="bg-gray-50 py-8 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Edit Your Profile</h2>
          <p className="text-gray-600">Click on any section below to add or update your details</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {editSections.map((section) => {
            const IconComponent = section.icon;
            return (
              <Card key={section.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-lg ${section.color} flex items-center justify-center mb-4`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{section.description}</p>
                  <Button
                    onClick={() => setActiveModal(section.id)}
                    className="w-full bg-[#6A0DAD] hover:bg-[#5A0B8F] text-white"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Details
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Modals */}
        <EducationEditModal
          isOpen={activeModal === 'education'}
          onClose={() => setActiveModal(null)}
          data={userData.education}
          onSave={(data) => handleSave('education', data)}
        />

        <TrainingEditModal
          isOpen={activeModal === 'training'}
          onClose={() => setActiveModal(null)}
          data={userData.training}
          onSave={(data) => handleSave('training', data)}
        />

        <ExperienceEditModal
          isOpen={activeModal === 'experience'}
          onClose={() => setActiveModal(null)}
          data={userData.experience}
          onSave={(data) => handleSave('experience', data)}
        />

        <SkillsEditModal
          isOpen={activeModal === 'softSkills'}
          onClose={() => setActiveModal(null)}
          data={userData.softSkills}
          title="Soft Skills"
          type="Skill"
          onSave={(data) => handleSave('softSkills', data)}
        />

        <SkillsEditModal
          isOpen={activeModal === 'technicalSkills'}
          onClose={() => setActiveModal(null)}
          data={userData.technicalSkills}
          title="Technical Skills"
          type="Skill"
          onSave={(data) => handleSave('technicalSkills', data)}
        />
      </div>
    </div>
  );
};

export default ProfileEditSection;