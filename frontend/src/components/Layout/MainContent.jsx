import React from 'react';
import FileExplorer from '../FileExplorer';
import CodeEditor from '../CodeEditor';
import LivePreview from '../LivePreview';

const MainContent = ({
  projects,
  activeProject,
  activeFile,
  currentFiles,
  onFileSelect,
  onCreateProject,
  onCreateFile,
  onFileDelete,
  onProjectDelete,
  onProjectRename,
  onFileRename,
  onSelectProject,
  onCodeChange
}) => {
  return (
    <div className="h-full flex overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Sidebar */}
      <div className="w-64 border-r border-indigo-200/50 bg-gradient-to-b from-white to-indigo-50/50 backdrop-blur-sm">
        <FileExplorer
          projects={projects}
          activeProject={activeProject}
          activeFile={activeFile}
          onFileSelect={onFileSelect}
          onCreateProject={onCreateProject}
          onCreateFile={onCreateFile}
          onFileDelete={onFileDelete}
          onProjectDelete={onProjectDelete}
          onProjectRename={onProjectRename}
          onFileRename={onFileRename}
          onSelectProject={onSelectProject}
        />
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col bg-white/80 backdrop-blur-sm border-r border-indigo-200/50">
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-3 border-b border-indigo-200/50 text-sm font-semibold text-indigo-900 flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
          {currentFiles[activeFile]?.name || 'Select a file to edit'}
        </div>
        <div className="flex-1 relative">
          {currentFiles.length > 0 && currentFiles[activeFile] ? (
            <div className="absolute inset-0">
              <CodeEditor
                value={currentFiles[activeFile]?.content || ''}
                onChange={onCodeChange}
                language="javascript"
              />
            </div>
          ) : (
            <div className="flex items-center justify-center h-full bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
              <div className="text-center p-8 bg-white/60 backdrop-blur-sm rounded-2xl border border-indigo-200/50 shadow-lg">
                <div className="text-6xl mb-6 animate-bounce">💻</div>
                <p className="text-indigo-900 font-bold text-lg mb-2">Welcome to CipherStudio Pro</p>
                <p className="text-indigo-700 text-sm mb-4">Created by Sahil - Your Advanced React IDE</p>
                <p className="text-indigo-600 text-sm">Create a project and select a file to start coding</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Preview */}
      <div className="w-96 bg-gradient-to-b from-white to-indigo-50/50 backdrop-blur-sm">
        <LivePreview files={currentFiles} />
      </div>
    </div>
  );
};

export default MainContent;