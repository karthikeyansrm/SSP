import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Plus, Trash2, Edit3, Clock, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export const EducationEditModal = ({ isOpen, onClose, data, onSave }) => {
  const [formData, setFormData] = useState({
    degree: data?.degree || '',
    department: data?.department || '',
    university: data?.university || '',
    yearOfPassing: data?.yearOfPassing || '',
    cgpa: data?.cgpa || ''
  });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    toast({
      title: "Education Updated",
      description: "Your education details are being processed for verification.",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit3 className="w-5 h-5" />
            Edit Education Details
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="degree">Degree</Label>
            <Input
              id="degree"
              value={formData.degree}
              onChange={(e) => setFormData(prev => ({ ...prev, degree: e.target.value }))}
              placeholder="e.g., B.Tech Computer Science"
            />
          </div>
          <div>
            <Label htmlFor="university">University</Label>
            <Input
              id="university"
              value={formData.university}
              onChange={(e) => setFormData(prev => ({ ...prev, university: e.target.value }))}
              placeholder="e.g., Stanford University"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="year">Year of Passing</Label>
              <Input
                id="year"
                value={formData.yearOfPassing}
                onChange={(e) => setFormData(prev => ({ ...prev, yearOfPassing: e.target.value }))}
                placeholder="2025"
              />
            </div>
            <div>
              <Label htmlFor="cgpa">CGPA</Label>
              <Input
                id="cgpa"
                value={formData.cgpa}
                onChange={(e) => setFormData(prev => ({ ...prev, cgpa: e.target.value }))}
                placeholder="8.9"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export const TrainingEditModal = ({ isOpen, onClose, data, onSave }) => {
  const [courses, setCourses] = useState(data || []);
  const [newCourse, setNewCourse] = useState({ course: '', progress: 0, status: 'ongoing' });
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const addCourse = () => {
    if (newCourse.course.trim()) {
      setCourses([...courses, { ...newCourse, id: Date.now(), verified: false, processing: true }]);
      setNewCourse({ course: '', progress: 0, status: 'ongoing' });
      setIsAdding(false);
    }
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter(course => course.id !== id));
  };

  const handleSubmit = () => {
    onSave(courses);
    toast({
      title: "Training Updated",
      description: "Your training details are being processed for verification.",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit3 className="w-5 h-5" />
            Edit Training & Courses
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {courses.map((course, index) => (
            <div key={course.id || index} className="p-4 border rounded-lg space-y-2">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-medium">{course.course}</h4>
                  <p className="text-sm text-gray-600">Progress: {course.progress}%</p>
                  <Badge variant={course.status === 'completed' ? 'default' : 'secondary'}>
                    {course.status}
                  </Badge>
                  {course.processing && (
                    <Badge className="ml-2 bg-orange-100 text-orange-800">
                      <Clock className="w-3 h-3 mr-1" />
                      Processing
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteCourse(course.id || index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          
          {isAdding ? (
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg space-y-3">
              <Input
                placeholder="Course name"
                value={newCourse.course}
                onChange={(e) => setNewCourse(prev => ({ ...prev, course: e.target.value }))}
              />
              <div className="flex gap-2">
                <Button onClick={addCourse} size="sm" className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
                  Add Course
                </Button>
                <Button onClick={() => setIsAdding(false)} variant="outline" size="sm">
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setIsAdding(true)}
              variant="outline"
              className="w-full border-dashed"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Course
            </Button>
          )}
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const ExperienceEditModal = ({ isOpen, onClose, data, onSave }) => {
  const [experiences, setExperiences] = useState(data || []);
  const [newExp, setNewExp] = useState({ role: '', organization: '', duration: '' });
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const addExperience = () => {
    if (newExp.role.trim() && newExp.organization.trim()) {
      setExperiences([...experiences, { ...newExp, id: Date.now(), verified: false, processing: true }]);
      setNewExp({ role: '', organization: '', duration: '' });
      setIsAdding(false);
    }
  };

  const deleteExperience = (id) => {
    setExperiences(experiences.filter(exp => exp.id !== id));
  };

  const handleSubmit = () => {
    onSave(experiences);
    toast({
      title: "Experience Updated",
      description: "Your experience details are being processed for verification.",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit3 className="w-5 h-5" />
            Edit Experience
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div key={exp.id || index} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-medium">{exp.role}</h4>
                  <p className="text-sm text-gray-600">{exp.organization}</p>
                  <p className="text-xs text-gray-500">{exp.duration}</p>
                  {exp.processing ? (
                    <Badge className="mt-2 bg-orange-100 text-orange-800">
                      <Clock className="w-3 h-3 mr-1" />
                      Processing
                    </Badge>
                  ) : exp.verified && (
                    <Badge className="mt-2 bg-[#28A745] hover:bg-[#28A745]">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteExperience(exp.id || index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          
          {isAdding ? (
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg space-y-3">
              <Input
                placeholder="Role/Position"
                value={newExp.role}
                onChange={(e) => setNewExp(prev => ({ ...prev, role: e.target.value }))}
              />
              <Input
                placeholder="Organization"
                value={newExp.organization}
                onChange={(e) => setNewExp(prev => ({ ...prev, organization: e.target.value }))}
              />
              <Input
                placeholder="Duration (e.g., Jun 2024 - Aug 2024)"
                value={newExp.duration}
                onChange={(e) => setNewExp(prev => ({ ...prev, duration: e.target.value }))}
              />
              <div className="flex gap-2">
                <Button onClick={addExperience} size="sm" className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
                  Add Experience
                </Button>
                <Button onClick={() => setIsAdding(false)} variant="outline" size="sm">
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setIsAdding(true)}
              variant="outline"
              className="w-full border-dashed"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Experience
            </Button>
          )}
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const SkillsEditModal = ({ isOpen, onClose, data, onSave, title, type }) => {
  const [skills, setSkills] = useState(data || []);
  const [newSkill, setNewSkill] = useState({ name: '', level: 1 });
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const addSkill = () => {
    if (newSkill.name.trim()) {
      setSkills([...skills, { ...newSkill, id: Date.now(), verified: false, processing: true }]);
      setNewSkill({ name: '', level: 1 });
      setIsAdding(false);
    }
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };

  const updateSkillLevel = (id, level) => {
    setSkills(skills.map(skill => skill.id === id ? { ...skill, level } : skill));
  };

  const handleSubmit = () => {
    onSave(skills);
    toast({
      title: `${title} Updated`,
      description: "Your skills are being processed for verification.",
    });
    onClose();
  };

  const renderStars = (level, skillId, editable = false) => {
    return [...Array(5)].map((_, i) => (
      <button
        key={i}
        type="button"
        disabled={!editable}
        onClick={() => editable && updateSkillLevel(skillId, i + 1)}
        className={`w-4 h-4 ${i < level ? 'text-[#FFD700]' : 'text-gray-300'} ${editable ? 'hover:text-[#FFD700] cursor-pointer' : ''}`}
      >
        ★
      </button>
    ));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit3 className="w-5 h-5" />
            Edit {title}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {skills.map((skill, index) => (
            <div key={skill.id || index} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-medium">{skill.name}</span>
                    {skill.processing ? (
                      <Badge className="bg-orange-100 text-orange-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Processing
                      </Badge>
                    ) : skill.verified && (
                      <Badge className="bg-[#28A745] hover:bg-[#28A745]">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {renderStars(skill.level, skill.id || index, true)}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteSkill(skill.id || index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          
          {isAdding ? (
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg space-y-3">
              <Input
                placeholder={`${type} name`}
                value={newSkill.name}
                onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
              />
              <div className="flex items-center gap-2">
                <Label>Level:</Label>
                <div className="flex gap-1">
                  {renderStars(newSkill.level, 'new', true)}
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={addSkill} size="sm" className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
                  Add {type}
                </Button>
                <Button onClick={() => setIsAdding(false)} variant="outline" size="sm">
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setIsAdding(true)}
              variant="outline"
              className="w-full border-dashed"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New {type}
            </Button>
          )}
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-[#6A0DAD] hover:bg-[#5A0B8F]">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};