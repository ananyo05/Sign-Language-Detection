import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader } from '@/components/Loader';
import { AlertCircle, RefreshCw, Clock, Target } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LogEntry } from '@shared/schema';
import { Button } from '@/components/ui/button';

export default function Logs() {
  const { data: logs, isLoading, error, refetch, dataUpdatedAt, isError } = useQuery<LogEntry[]>({
    queryKey: ['/api/logs'],
    refetchInterval: 5000,
    retry: 3,
    retryDelay: 2000,
  });

  const formatTimestamp = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(date);
    } catch {
      return timestamp;
    }
  };

  const formatLastUpdate = () => {
    if (!dataUpdatedAt) return '';
    const seconds = Math.floor((Date.now() - dataUpdatedAt) / 1000);
    if (seconds < 5) return 'Just now';
    return `${seconds}s ago`;
  };

  const getConfidenceBadgeVariant = (confidence: number) => {
    if (confidence >= 0.9) return 'default';
    if (confidence >= 0.7) return 'secondary';
    return 'outline';
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">Prediction Logs</h1>
              <p className="text-muted-foreground">
                Historical record of all sign language detections
              </p>
            </div>
            <div className="flex items-center gap-3">
              {dataUpdatedAt && !isError && (
                <span className="text-sm text-muted-foreground" data-testid="text-last-update">
                  Updated {formatLastUpdate()}
                </span>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                disabled={isLoading}
                data-testid="button-refresh-logs"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <RefreshCw className="w-4 h-4" />
            <span>Auto-refreshing every 5 seconds</span>
          </div>
        </div>

        {isError && (
          <Alert variant="destructive" className="mb-6" data-testid="alert-logs-error">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Failed to Load Logs</AlertTitle>
            <AlertDescription>
              Unable to fetch prediction logs from the backend. Please ensure the FastAPI server is running on http://127.0.0.1:8000
            </AlertDescription>
          </Alert>
        )}

        {isLoading && !logs ? (
          <Card>
            <CardContent className="p-12">
              <Loader size="lg" text="Loading prediction logs..." />
            </CardContent>
          </Card>
        ) : isError ? (
          <Card data-testid="card-logs-error-state">
            <CardContent className="p-12 text-center">
              <AlertCircle className="w-16 h-16 mx-auto mb-4 text-destructive" />
              <h3 className="text-xl font-semibold mb-2">Backend Not Available</h3>
              <p className="text-muted-foreground mb-4">
                The FastAPI backend is not responding. Please start the backend server and try again.
              </p>
              <Button onClick={() => refetch()} variant="outline" data-testid="button-retry-logs">
                <RefreshCw className="w-4 h-4 mr-2" />
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : logs && logs.length === 0 ? (
          <Card data-testid="card-logs-empty">
            <CardContent className="p-12 text-center">
              <Target className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No Predictions Yet</h3>
              <p className="text-muted-foreground">
                Start using the Live Detection page to create prediction logs
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>All Predictions</CardTitle>
              <CardDescription data-testid="text-logs-count">
                {logs?.length || 0} total prediction{logs && logs.length !== 1 ? 's' : ''} recorded
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="table-logs">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold text-sm">ID</th>
                      <th className="text-left p-4 font-semibold text-sm">Detected Sign</th>
                      <th className="text-left p-4 font-semibold text-sm">Confidence</th>
                      <th className="text-left p-4 font-semibold text-sm">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs?.map((log, index) => (
                      <tr 
                        key={log.id} 
                        className="border-b border-border last:border-0 hover-elevate transition-colors"
                        data-testid={`log-row-${index}`}
                      >
                        <td className="p-4">
                          <code className="text-xs text-muted-foreground font-mono" data-testid={`log-id-${index}`}>
                            {log.id.slice(0, 8)}...
                          </code>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-lg" data-testid={`log-label-${index}`}>
                              {log.label}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={getConfidenceBadgeVariant(log.confidence)}
                              className="font-mono"
                              data-testid={`log-confidence-${index}`}
                            >
                              {Math.round(log.confidence * 100)}%
                            </Badge>
                            <div className="h-2 w-24 bg-muted rounded-full overflow-hidden hidden sm:block">
                              <div 
                                className={`h-full bg-gradient-to-r from-primary to-chart-2 transition-all`}
                                style={{ width: `${log.confidence * 100}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm" data-testid={`log-timestamp-${index}`}>
                              {formatTimestamp(log.timestamp)}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
