import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Zustand Todo App',
  description: 'Todo app demonstrating Zustand state management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-background">
          <div className="container mx-auto py-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-primary mb-2">Zustand Todo App</h1>
              <p className="text-muted-foreground">State management with Zustand</p>
            </div>
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}