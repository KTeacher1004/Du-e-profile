'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, LogOut, Lock } from 'lucide-react';
import ProjectModal from './components/ProjectModal';
import ExperienceModal from './components/ExperienceModal';
import LoginModal from './components/LoginModal';

export default function EPortfolio() {
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [editingExperience, setEditingExperience] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [contactStatus, setContactStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check for existing auth token on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setAuthToken(token);
      setIsAdminMode(true);
    }
    fetchProjects();
    fetchExperiences();
  }, []);

  const handleLogin = (token) => {
    setAuthToken(token);
    setIsAdminMode(true);
    localStorage.setItem('adminToken', token);
  };

  const handleLogout = () => {
    setAuthToken(null);
    setIsAdminMode(false);
    localStorage.removeItem('adminToken');
    setShowProjectModal(false);
    setShowExperienceModal(false);
    setEditingProject(null);
    setEditingExperience(null);
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const fetchExperiences = async () => {
    try {
      const response = await fetch('/api/experiences');
      const data = await response.json();
      setExperiences(data);
    } catch (error) {
      console.error('Error fetching experiences:', error);
    }
  };

  const handleAddProject = async (projectData) => {
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData),
      });
      if (response.ok) {
        fetchProjects();
      }
    } catch (error) {
      console.error('Error adding project:', error);
    }
  };

  const handleEditProject = async (projectData) => {
    try {
      const response = await fetch(`/api/projects/${editingProject.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData),
      });
      if (response.ok) {
        fetchProjects();
        setEditingProject(null);
      }
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const handleDeleteProject = async (id) => {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        const response = await fetch(`/api/projects/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchProjects();
        }
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  const handleAddExperience = async (experienceData) => {
    try {
      const response = await fetch('/api/experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(experienceData),
      });
      if (response.ok) {
        fetchExperiences();
      }
    } catch (error) {
      console.error('Error adding experience:', error);
    }
  };

  const handleEditExperience = async (experienceData) => {
    try {
      const response = await fetch(`/api/experiences/${editingExperience.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(experienceData),
      });
      if (response.ok) {
        fetchExperiences();
        setEditingExperience(null);
      }
    } catch (error) {
      console.error('Error updating experience:', error);
    }
  };

  const handleDeleteExperience = async (id) => {
    if (confirm('Are you sure you want to delete this experience?')) {
      try {
        const response = await fetch(`/api/experiences/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchExperiences();
        }
      } catch (error) {
        console.error('Error deleting experience:', error);
      }
    }
  };

  const openEditProject = (project) => {
    setEditingProject(project);
    setShowProjectModal(true);
  };

  const openEditExperience = (experience) => {
    setEditingExperience(experience);
    setShowExperienceModal(true);
  };

  const closeModals = () => {
    setShowProjectModal(false);
    setShowExperienceModal(false);
    setEditingProject(null);
    setEditingExperience(null);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setContactStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setContactStatus({
          type: 'success',
          message: data.message || 'Message sent successfully!'
        });
        setContactForm({ name: '', email: '', message: '' });
        // Clear success message after 5 seconds
        setTimeout(() => {
          setContactStatus({ type: '', message: '' });
        }, 5000);
      } else {
        setContactStatus({
          type: 'error',
          message: data.error || data.message || 'Failed to send message. Please try again.'
        });
        // Log error details for debugging
        if (data.details) {
          console.error('Email error details:', data.details);
        }
      }
    } catch (error) {
      setContactStatus({
        type: 'error',
        message: 'Connection error. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]">
      {/* HERO / Background picture */}
      <header
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg animate-pulse">
            Welcome to my e-portfolio
          </h1>
          <div className="mt-6 flex justify-center gap-3">
            <a
              href="#about"
              className="rounded-full bg-white/90 px-5 py-2 text-sm font-medium text-gray-900 shadow hover:shadow-lg hover:bg-white"
            >
              About me
            </a>
            <a
              href="#contact"
              className="rounded-full bg-transparent border border-white/60 px-5 py-2 text-sm text-white hover:bg-white/10"
            >
              Contact
            </a>
          </div>
          
          {/* Admin Login/Logout */}
          <div className="mt-4 flex justify-center">
            {!isAdminMode ? (
              <button
                onClick={() => setShowLoginModal(true)}
                className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 text-white hover:bg-white/30 transition-colors flex items-center gap-2"
              >
                <Lock size={16} />
                Admin Login
              </button>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-red-500/80 backdrop-blur-sm rounded-full px-6 py-2 text-white hover:bg-red-600/80 transition-colors flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 -mt-16 relative z-10">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(0,200,255,0.1),transparent_60%)]" />
        
        {/* Mode Indicator */}
        {isAdminMode && (
          <div className="fixed top-4 right-4 z-50 bg-cyan-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <span className="text-sm">🔧 Admin Mode</span>
          </div>
        )}

        {/* ABOUT ME */}
        <section
          id="about"
          className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center border border-gray-100"
        >
          <div className="md:col-span-1 flex items-center justify-center">
            <img
              src="/image.jpg"
              alt="Portrait"
              className="w-40 h-40 rounded-full object-cover shadow-md border-4 border-white"
              onError={(e) => {
                e.target.src = 'https://ui-avatars.com/api/?name=Pham+Nguyen+Khanh+Du&size=160&background=0ea5e9&color=fff&bold=true';
              }}
            />
          </div>
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold mb-2">About me</h2>
            <p className="text-gray-700 leading-relaxed">
              I am Phạm Nguyễn Khánh Dư, a biotechnology student at the University of Science, National University, Ho Chi Minh City. This is my e-portfolio about me.
            </p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li>
                <strong>Location:</strong> Ho Chi Minh City, Vietnam
              </li>
              <li>
                <strong>Education:</strong> biotechnology student at the University of Science, National University, Ho Chi Minh City
              </li>
              <li>
                <strong>Languages:</strong> Vietnamese (native), English (basic)
              </li>
            </ul>
          </div>
        </section>

        {/* RESEARCH & SKILLS */}
        <section className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <span className="text-cyan-600">🔬</span> Research & Projects
              </h3>
              {isAdminMode && (
                <button
                  onClick={() => setShowProjectModal(true)}
                  className="flex items-center gap-1 px-3 py-1 text-sm bg-cyan-600 text-white rounded-md hover:bg-cyan-700"
                >
                  <Plus size={16} />
                  Add
                </button>
              )}
            </div>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{project.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                      <div className="flex gap-2 mt-2">
                        <span className="text-xs px-2 py-1 bg-cyan-100 text-cyan-800 rounded-full">
                          {project.year}
                        </span>
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-800 rounded-full">
                          {project.type}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          project.status === 'completed' ? 'bg-green-100 text-green-800' :
                          project.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {project.status === 'completed' ? 'Completed' :
                           project.status === 'ongoing' ? 'Ongoing' : 'Planned'}
                        </span>
                      </div>
                    </div>
                    {isAdminMode && (
                      <div className="flex gap-1 ml-2">
                        <button
                          onClick={() => openEditProject(project)}
                          className="p-1 text-gray-500 hover:text-cyan-600"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="p-1 text-gray-500 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <span className="text-amber-600">🧠</span> Skills & Experience
              </h3>
              {isAdminMode && (
                <button
                  onClick={() => setShowExperienceModal(true)}
                  className="flex items-center gap-1 px-3 py-1 text-sm bg-amber-600 text-white rounded-md hover:bg-amber-700"
                >
                  <Plus size={16} />
                  Add
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {experiences.map((experience) => (
                <div key={experience.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{experience.title}</h4>
                      <p className="text-sm text-gray-600">{experience.organization}</p>
                      <p className="text-xs text-gray-500 mt-1">{experience.period}</p>
                      <p className="text-sm text-gray-700 mt-2">{experience.description}</p>
                      <span className="text-xs px-2 py-1 bg-amber-100 text-amber-800 rounded-full mt-2 inline-block">
                        {experience.type === 'work' ? 'Work' :
                         experience.type === 'education' ? 'Education' :
                         experience.type === 'volunteer' ? 'Volunteer' : 'Award'}
                      </span>
                    </div>
                    {isAdminMode && (
                      <div className="flex gap-1 ml-2">
                        <button
                          onClick={() => openEditExperience(experience)}
                          className="p-1 text-gray-500 hover:text-amber-600"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteExperience(experience.id)}
                          className="p-1 text-gray-500 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-gray-700 mb-3">Hard skills</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="font-medium">Lab</p>
                  <ul className="text-gray-700 list-disc list-inside">
                    <li>Plant: micropropagation, cell culture</li>
                    <li>Microbiology: culturing, plating, PCR & qPCR</li>
                    <li>Protein work: SDS-PAGE, western blot</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium">Data & Tools</p>
                  <ul className="text-gray-700 list-disc list-inside">
                    <li>Bioinformatics: QIIME2, protein blast, primer design</li>
                    <li>Data tool: Excel, GraphPad, R, SPSS</li>
                    <li>Image analysis: ImageJ, Gel Analysis</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-gray-700">Soft skills</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-cyan-100 to-blue-100 border border-cyan-200">Teamwork</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200">Presentation</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-lime-100 to-green-100 border border-lime-200">Experiment design</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-pink-100 to-rose-100 border border-pink-200">Time management</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-12 border border-gray-100">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-green-600">📬</span> Contact me
          </h3>
          <p className="text-gray-700 mb-4">You can contact me via:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-700"><strong>Email:</strong> phamnkdu@gmail.com</p>
              <p className="text-sm text-gray-700"><strong>Phone:</strong> +84 979 028 953</p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-3">
              {contactStatus.message && (
                <div className={`p-3 rounded-md text-sm ${
                  contactStatus.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {contactStatus.message}
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">Message</label>
                <textarea
                  name="message"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Short message"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`rounded-md px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-700 text-white hover:shadow-lg transition-all ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send'}
              </button>
            </form>
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 py-6">
          © {new Date().getFullYear()} 2025 Biotechnology Student. All rights reserved.
        </footer>
      </main>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />

      {/* Modals - Only show in admin mode */}
      {isAdminMode && (
        <>
          <ProjectModal
            isOpen={showProjectModal}
            onClose={closeModals}
            onSave={editingProject ? handleEditProject : handleAddProject}
            project={editingProject}
            isEdit={!!editingProject}
          />

          <ExperienceModal
            isOpen={showExperienceModal}
            onClose={closeModals}
            onSave={editingExperience ? handleEditExperience : handleAddExperience}
            experience={editingExperience}
            isEdit={!!editingExperience}
          />
        </>
      )}
    </div>
  );
}

