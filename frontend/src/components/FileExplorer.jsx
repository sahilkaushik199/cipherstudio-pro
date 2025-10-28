import React, { useState, useEffect } from 'react';
import { File, Plus, FolderPlus, Folder, MoreVertical, Trash2, Edit3 } from 'lucide-react';

const FileExplorer = ({ projects, activeProject, activeFile, onFileSelect, onCreateProject, onCreateFile, onFileDelete, onProjectDelete, onProjectRename, onFileRename, onSelectProject }) => {
  const [showProjectMenu, setShowProjectMenu] = useState(null);
  const [showFileMenu, setShowFileMenu] = useState(null);

  useEffect(() => {
    const handleClickOutside = () => {
      setShowProjectMenu(null);
      setShowFileMenu(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);
  const handleCreateProject = () => {
    const name = prompt('Enter project name:', 'MyReactApp');
    if (name) {
      onCreateProject(name);
    }
  };

  const handleCreateFile = () => {
    const name = prompt('Enter file name:', 'Component.jsx');
    if (name) {
      onCreateFile(name);
    }
  };

  const handleProjectRename = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    const newName = prompt('Enter new project name:', project.name);
    if (newName && newName !== project.name) {
      onProjectRename(projectId, newName);
    }
    setShowProjectMenu(null);
  };

  const handleProjectDelete = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    if (confirm(`Delete project "${project.name}"?`)) {
      onProjectDelete(projectId);
    }
    setShowProjectMenu(null);
  };

  const handleFileRename = (index) => {
    const currentProject = projects.find(p => p.id === activeProject);
    const file = currentProject.files[index];
    const newName = prompt('Enter new file name:', file.name);
    if (newName && newName !== file.name) {
      onFileRename(index, newName);
    }
    setShowFileMenu(null);
  };

  const handleFileDelete = (index) => {
    const currentProject = projects.find(p => p.id === activeProject);
    const file = currentProject.files[index];
    if (confirm(`Delete file "${file.name}"?`)) {
      onFileDelete(index);
    }
    setShowFileMenu(null);
  };

  return (
    <div className="h-full bg-gradient-to-b from-white to-indigo-50/50 flex flex-col">
      <div className="p-4 border-b border-indigo-200/50 flex-shrink-0 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs text-indigo-700 uppercase font-bold tracking-wider flex items-center gap-2">
            <Folder size={14} className="text-indigo-600" />
            Project Explorer
          </h3>
        </div>
        
        <button 
          onClick={handleCreateProject}
          className="w-full flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          <FolderPlus size={16} />
          New Project
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {projects.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No projects yet</p>
            <p className="text-gray-400 text-xs mt-1">Create your first project</p>
          </div>
        ) : (
          projects.map((project) => {
            const isActive = activeProject === project.id;
            const currentFiles = project.files || [];
            
            return (
              <div key={project.id} className="border border-indigo-200/50 rounded-lg shadow-sm bg-white/80 backdrop-blur-sm">
                <div 
                  className={`flex items-center justify-between p-3 cursor-pointer rounded-t-lg transition-all duration-200 ${
                    isActive ? 'bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-900 shadow-sm' : 'bg-white/60 hover:bg-indigo-50/50'
                  }`}
                  onClick={() => onSelectProject(project.id)}
                >
                  <div className="flex items-center gap-2">
                    <Folder size={16} className={isActive ? 'text-indigo-600' : 'text-slate-500'} />
                    <span className="text-sm font-semibold">{project.name}</span>
                    {project.mongoId && (
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" title="Saved to MongoDB"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {isActive && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCreateFile();
                        }}
                        className="p-1.5 hover:bg-indigo-200 rounded-lg transition-colors"
                        title="Add file"
                      >
                        <Plus size={14} className="text-indigo-600" />
                      </button>
                    )}
                    <div className="relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowProjectMenu(showProjectMenu === project.id ? null : project.id);
                        }}
                        className="p-1 hover:bg-gray-200 rounded"
                        title="Project options"
                      >
                        <MoreVertical size={12} />
                      </button>
                      {showProjectMenu === project.id && (
                        <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-32">
                          <button 
                            onClick={() => handleProjectRename(project.id)}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 text-left"
                          >
                            <Edit3 size={12} />
                            Rename
                          </button>
                          <button 
                            onClick={() => handleProjectDelete(project.id)}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 text-red-600 text-left"
                          >
                            <Trash2 size={12} />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {isActive && currentFiles.length > 0 && (
                  <div className="border-t border-indigo-200/50 bg-gradient-to-b from-indigo-50/30 to-purple-50/30">
                    {currentFiles.map((file, i) => (
                      <div 
                        key={i}
                        className={`group flex items-center justify-between px-4 py-2 cursor-pointer transition-all duration-200 ${
                          activeFile === i 
                            ? 'bg-gradient-to-r from-indigo-200 to-purple-200 text-indigo-900 shadow-sm' 
                            : 'hover:bg-white/60 text-slate-700'
                        }`}
                        onClick={() => onFileSelect(i)}
                      >
                        <div className="flex items-center gap-2">
                          <File size={14} className={activeFile === i ? 'text-indigo-600' : 'text-slate-500'} />
                          <span className="text-sm font-medium">{file.name}</span>
                        </div>
                        <div className="relative">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowFileMenu(showFileMenu === i ? null : i);
                            }}
                            className="p-1 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100"
                            title="File options"
                          >
                            <MoreVertical size={10} />
                          </button>
                          {showFileMenu === i && (
                            <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-28">
                              <button 
                                onClick={() => handleFileRename(i)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 text-left"
                              >
                                <Edit3 size={10} />
                                Rename
                              </button>
                              <button 
                                onClick={() => handleFileDelete(i)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 text-red-600 text-left"
                              >
                                <Trash2 size={10} />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default FileExplorer;