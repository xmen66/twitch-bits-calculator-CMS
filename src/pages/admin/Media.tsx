import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { db, Media as MediaType } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Upload, Trash2, Copy } from 'lucide-react';

export const Media: React.FC = () => {
  const [mediaList, setMediaList] = useState<MediaType[]>([]);

  useEffect(() => {
    setMediaList(db.getMedia());
  }, []);

  const onDrop = (acceptedFiles: File[]) => {
    acceptedFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const fileUrl = reader.result as string;
        const newMedia: MediaType = {
          id: crypto.randomUUID(),
          fileName: file.name,
          fileUrl,
          uploadedAt: new Date().toISOString()
        };
        db.saveMedia(newMedia);
        setMediaList(db.getMedia());
      };
      reader.readAsDataURL(file);
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'image/*': []
    }
  });

  const handleDelete = (id: string) => {
    if (confirm('Delete this image?')) {
      db.deleteMedia(id);
      setMediaList(db.getMedia());
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('Image URL copied to clipboard!');
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Media Library</h1>
          <p className="text-gray-400">Manage your uploaded images.</p>
        </div>
      </div>

      {/* Upload Area */}
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-twitch-accent bg-twitch-accent/10' : 'border-white/10 hover:border-twitch-accent/50 hover:bg-white/5'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-twitch-card rounded-full flex items-center justify-center">
            <Upload className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-lg font-medium text-white">
            {isDragActive ? 'Drop images here...' : 'Drag & drop images here, or click to select'}
          </p>
          <p className="text-sm text-gray-500">Supports JPG, PNG, GIF</p>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {mediaList.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No media uploaded yet.
          </div>
        ) : (
          mediaList.map((item) => (
            <div key={item.id} className="group relative aspect-square glass-card overflow-hidden rounded-lg">
              <img 
                src={item.fileUrl} 
                alt={item.fileName} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <Button size="sm" variant="secondary" onClick={() => copyToClipboard(item.fileUrl)}>
                  <Copy className="w-4 h-4 mr-1" /> Copy URL
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 text-xs truncate text-center text-gray-300">
                {item.fileName}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
