import React, { useState } from 'react';
import { Save, FolderOpen, Download, Database } from 'lucide-react';

const ProjectManager = ({ onSave, onLoad, onExport, projectId }) => {
  const [loadId, setLoadId] = useState('');

  return (
    <div className="bg-gradient-to-r from-white via-indigo-50/30 to-purple-50/30 px-6 py-4 border-b border-indigo-200/50 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onSave} 
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Save size={16} />
            Save Project
          </button>
          
          <button 
            onClick={onExport} 
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Download size={16} />
            Export
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Enter Project ID"
            value={loadId}
            onChange={(e) => setLoadId(e.target.value)}
            className="px-4 py-2 border-2 border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 backdrop-blur-sm transition-all duration-200"
          />
          <button 
            onClick={() => onLoad(loadId)} 
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FolderOpen size={16} />
            Load
          </button>
        </div>
        
        {projectId && (
          <div className="flex items-center gap-2 text-sm text-indigo-800 bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-lg border border-indigo-200 shadow-sm">
            <Database size={16} className="text-indigo-600" />
            <span className="font-medium">Project ID: <span className="font-mono font-bold text-indigo-900">{projectId}</span></span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectManager;