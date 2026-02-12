import React, { useEffect, useState } from 'react';
import { db, ThemeSettings } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { RefreshCw } from 'lucide-react';

export const Design: React.FC = () => {
  const [theme, setTheme] = useState<ThemeSettings>(db.getTheme());

  useEffect(() => {
    // Live preview
    db.saveTheme(theme);
  }, [theme]);

  const handleReset = () => {
    if (confirm('Reset to default theme?')) {
      const defaultTheme: ThemeSettings = {
        bodyFont: 'Inter, sans-serif',
        headingFont: 'Inter, sans-serif',
        baseFontSize: 16,
        headingScale: 1.2,
        primaryColor: '#9146ff',
        secondaryColor: '#18181b',
        backgroundColor: '#0e0e10',
        textColor: '#efeff1',
        containerWidth: 'max-w-4xl',
        paragraphSpacing: '1.5rem',
        lineHeight: '1.6',
        darkModeEnabled: true,
      };
      setTheme(defaultTheme);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-bold">Design & Theme</h1>
          <p className="text-gray-400">Customize the look and feel of your blog instantly.</p>
        </div>
        <Button variant="outline" onClick={handleReset} className="gap-2">
          <RefreshCw className="w-4 h-4" /> Reset Defaults
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Colors */}
        <div className="glass-card p-6 space-y-6">
          <h2 className="text-xl font-bold border-b border-white/5 pb-2">Colors</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Primary Color (Accent)</Label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={theme.primaryColor}
                  onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                  className="h-10 w-10 bg-transparent border-none cursor-pointer"
                />
                <Input 
                  value={theme.primaryColor}
                  onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Background Color</Label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={theme.backgroundColor}
                  onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                  className="h-10 w-10 bg-transparent border-none cursor-pointer"
                />
                <Input 
                  value={theme.backgroundColor}
                  onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Text Color</Label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={theme.textColor}
                  onChange={(e) => setTheme({ ...theme, textColor: e.target.value })}
                  className="h-10 w-10 bg-transparent border-none cursor-pointer"
                />
                <Input 
                  value={theme.textColor}
                  onChange={(e) => setTheme({ ...theme, textColor: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="glass-card p-6 space-y-6">
          <h2 className="text-xl font-bold border-b border-white/5 pb-2">Typography</h2>
          
          <div className="space-y-2">
            <Label>Body Font Family</Label>
            <Input 
              value={theme.bodyFont}
              onChange={(e) => setTheme({ ...theme, bodyFont: e.target.value })}
              placeholder="e.g. Inter, sans-serif"
            />
            <p className="text-xs text-gray-500">Supports Google Fonts names if imported.</p>
          </div>

          <div className="space-y-2">
            <Label>Heading Font Family</Label>
            <Input 
              value={theme.headingFont}
              onChange={(e) => setTheme({ ...theme, headingFont: e.target.value })}
              placeholder="e.g. Inter, sans-serif"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Base Font Size (px)</Label>
              <Input 
                type="number"
                value={theme.baseFontSize}
                onChange={(e) => setTheme({ ...theme, baseFontSize: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label>Line Height</Label>
              <Input 
                value={theme.lineHeight}
                onChange={(e) => setTheme({ ...theme, lineHeight: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-xl font-bold border-b border-white/5 pb-2 mb-4">Preview</h2>
        <div 
          className="border border-white/10 p-8 rounded-lg"
          style={{
            backgroundColor: theme.backgroundColor,
            color: theme.textColor,
            fontFamily: theme.bodyFont,
            fontSize: `${theme.baseFontSize}px`,
            lineHeight: theme.lineHeight
          }}
        >
          <h1 style={{ fontFamily: theme.headingFont, color: theme.primaryColor, fontSize: '2.5em', marginBottom: '0.5em', fontWeight: 'bold' }}>Sample Blog Post Title</h1>
          <p style={{ marginBottom: '1em' }}>
            This is how your blog content will appear. The primary color is used for accents and links. 
            You can adjust the spacing, font sizes, and colors to match your brand.
          </p>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: '1.8em', marginBottom: '0.5em', fontWeight: 'bold' }}>Subheading Example</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            <span style={{ color: theme.primaryColor, fontWeight: 'bold' }}> This is a highlighted text/link.</span>
          </p>
          <button 
            style={{ 
              backgroundColor: theme.primaryColor, 
              color: 'white', 
              padding: '10px 20px', 
              borderRadius: '6px', 
              border: 'none', 
              marginTop: '20px',
              fontWeight: 'bold'
            }}
          >
            Button Example
          </button>
        </div>
      </div>
    </div>
  );
};
