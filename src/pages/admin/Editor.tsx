import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';
import LinkExtension from '@tiptap/extension-link';
import { db, Post } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Select } from '../../components/ui/Select';
import { Save, ArrowLeft, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null;
  }

  const addImage = () => {
    const url = window.prompt('URL');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);
    
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  return (
    <div className="flex flex-wrap gap-2 p-2 border-b border-white/10 bg-white/5 rounded-t-lg mb-2">
      <Button 
        type="button"
        variant={editor.isActive('bold') ? 'default' : 'ghost'} 
        size="sm"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className="font-bold"
      >
        B
      </Button>
      <Button 
        type="button"
        variant={editor.isActive('italic') ? 'default' : 'ghost'} 
        size="sm"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className="italic"
      >
        I
      </Button>
      <Button 
        type="button"
        variant={editor.isActive('heading', { level: 2 }) ? 'default' : 'ghost'} 
        size="sm"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        H2
      </Button>
      <Button 
        type="button"
        variant={editor.isActive('heading', { level: 3 }) ? 'default' : 'ghost'} 
        size="sm"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      >
        H3
      </Button>
      <Button 
        type="button"
        variant={editor.isActive('bulletList') ? 'default' : 'ghost'} 
        size="sm"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        List
      </Button>
      <Button 
        type="button"
        variant="ghost" 
        size="sm"
        onClick={setLink}
        className={editor.isActive('link') ? 'bg-twitch-accent' : ''}
      >
        <LinkIcon className="w-4 h-4" />
      </Button>
      <Button 
        type="button"
        variant="ghost" 
        size="sm"
        onClick={addImage}
      >
        <ImageIcon className="w-4 h-4" />
      </Button>
    </div>
  );
};

export const Editor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [post, setPost] = useState<Partial<Post>>({
    title: '',
    slug: '',
    status: 'draft',
    metaTitle: '',
    metaDescription: '',
    content: '',
  });

  const editor = useEditor({
    extensions: [
      StarterKit,
      ImageExtension,
      LinkExtension.configure({
        openOnClick: false,
      }),
    ],
    content: '',
    onUpdate: ({ editor }) => {
      setPost(prev => ({ ...prev, content: editor.getHTML() }));
    },
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none focus:outline-none min-h-[300px]',
      },
    },
  });

  useEffect(() => {
    if (isEditing && id) {
      const posts = db.getPosts();
      const found = posts.find(p => p.id === id);
      if (found) {
        setPost(found);
        editor?.commands.setContent(found.content);
      } else {
        navigate('/admin/posts');
      }
    }
  }, [id, isEditing, navigate, editor]);

  // Auto-generate slug from title if new
  useEffect(() => {
    if (!isEditing && post.title && !post.slug) {
      setPost(prev => ({
        ...prev,
        slug: post.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || ''
      }));
    }
  }, [post.title, isEditing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPost: Post = {
      ...post as Post,
      id: post.id || crypto.randomUUID(),
      content: editor?.getHTML() || '',
      updatedAt: new Date().toISOString(),
      createdAt: post.createdAt || new Date().toISOString(),
      readingTime: '5 min read', // Mock calculation
      authorId: '1',
      // Default missing fields
      categoryId: post.categoryId || 'General',
      tags: post.tags || [],
      schemaJson: post.schemaJson || '{}',
      robotsMeta: post.robotsMeta || 'index, follow',
      twitterCard: post.twitterCard || 'summary_large_image',
      openGraphImage: post.openGraphImage || '',
      openGraphTitle: post.openGraphTitle || post.title || '',
      openGraphDescription: post.openGraphDescription || post.metaDescription || '',
      canonicalUrl: post.canonicalUrl || '',
      focusKeyword: post.focusKeyword || '',
      metaTitle: post.metaTitle || post.title || '',
      metaDescription: post.metaDescription || '',
      featuredImage: post.featuredImage || '',
      publishDate: post.publishDate || new Date().toISOString(),
    };

    db.savePost(newPost);
    navigate('/admin/posts');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-20">
      <div className="flex items-center justify-between sticky top-0 bg-twitch-bg z-20 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <Button type="button" variant="ghost" onClick={() => navigate('/admin/posts')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <h1 className="text-2xl font-bold">{isEditing ? 'Edit Post' : 'Create Post'}</h1>
        </div>
        <div className="flex gap-2">
          <Select 
            value={post.status} 
            onChange={(e) => setPost({ ...post, status: e.target.value as any })}
            className="w-32"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </Select>
          <Button type="submit" className="gap-2">
            <Save className="w-4 h-4" /> Save
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Post Title</Label>
            <Input
              id="title"
              value={post.title}
              onChange={(e) => setPost({ ...post, title: e.target.value })}
              placeholder="Enter post title"
              className="text-lg font-bold"
              required
            />
          </div>

          <div className="glass-card rounded-lg border border-white/10 overflow-hidden">
             <MenuBar editor={editor} />
             <div className="p-4 bg-twitch-bg/50">
               <EditorContent editor={editor} />
             </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          {/* General Settings */}
          <div className="glass-card p-4 space-y-4">
            <h3 className="font-bold border-b border-white/5 pb-2">Settings</h3>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={post.slug}
                onChange={(e) => setPost({ ...post, slug: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={post.categoryId}
                onChange={(e) => setPost({ ...post, categoryId: e.target.value })}
                placeholder="e.g. Guides"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="featuredImage">Featured Image URL</Label>
              <Input
                id="featuredImage"
                value={post.featuredImage}
                onChange={(e) => setPost({ ...post, featuredImage: e.target.value })}
              />
            </div>
          </div>

          {/* SEO Settings */}
          <div className="glass-card p-4 space-y-4">
            <h3 className="font-bold border-b border-white/5 pb-2">SEO</h3>
            <div className="space-y-2">
              <Label htmlFor="metaTitle">Meta Title</Label>
              <Input
                id="metaTitle"
                value={post.metaTitle}
                onChange={(e) => setPost({ ...post, metaTitle: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="metaDesc">Meta Description</Label>
              <textarea
                id="metaDesc"
                value={post.metaDescription}
                onChange={(e) => setPost({ ...post, metaDescription: e.target.value })}
                className="w-full bg-twitch-bg border border-white/20 rounded-md p-2 text-sm text-white"
                rows={3}
              />
            </div>
            <div className="space-y-2">
               <Label htmlFor="canonical">Canonical URL Override</Label>
               <Input
                 id="canonical"
                 value={post.canonicalUrl}
                 onChange={(e) => setPost({ ...post, canonicalUrl: e.target.value })}
               />
            </div>
            <div className="space-y-2">
               <Label htmlFor="schema">Schema JSON (Article)</Label>
               <textarea
                 id="schema"
                 value={post.schemaJson}
                 onChange={(e) => setPost({ ...post, schemaJson: e.target.value })}
                 className="w-full bg-twitch-bg border border-white/20 rounded-md p-2 text-sm text-white font-mono"
                 rows={3}
                 placeholder="{ ... }"
               />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
