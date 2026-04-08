import { Link, useLocation } from 'wouter';
import { Activity, Home, List } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-3 hover-elevate active-elevate-2 px-3 py-2 rounded-lg transition-colors cursor-pointer" data-testid="button-logo">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                SignAI
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/" data-testid="link-nav-home">
              <Button
                variant={location === '/' ? 'secondary' : 'ghost'}
                size="sm"
                className="gap-2"
                data-testid="button-nav-home"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Button>
            </Link>

            <Link href="/detection" data-testid="link-nav-detection">
              <Button
                variant={location === '/detection' ? 'secondary' : 'ghost'}
                size="sm"
                className="gap-2"
                data-testid="button-nav-detection"
              >
                <Activity className="w-4 h-4" />
                <span className="hidden sm:inline">Live Detection</span>
              </Button>
            </Link>

            <Link href="/logs" data-testid="link-nav-logs">
              <Button
                variant={location === '/logs' ? 'secondary' : 'ghost'}
                size="sm"
                className="gap-2"
                data-testid="button-nav-logs"
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">Logs</span>
              </Button>
            </Link>

            <Link href="/detection" data-testid="link-cta-detection">
              <Button
                className="ml-2 bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity"
                data-testid="button-cta-start-detection"
              >
                Start Detection
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
