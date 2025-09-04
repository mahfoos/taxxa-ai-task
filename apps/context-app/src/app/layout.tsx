import type { Metadata } from 'next';
import { AppProvider } from '../context/AppContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Context API Todo App',
  description: 'Todo app demonstrating React Context API state management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <div className="min-h-screen bg-background">
            <div className="container mx-auto py-8">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-primary mb-2">Context API Todo App</h1>
                <p className="text-muted-foreground">State management with React Context API</p>
              </div>
              {children}
            </div>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}