import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Loader2, AlertCircle, Clock } from 'lucide-react';
import { PredictionResponse } from '@shared/schema';

interface PredictionDisplayProps {
  prediction: PredictionResponse | null;
  recentPredictions?: PredictionResponse[];
}

export function PredictionDisplay({ prediction, recentPredictions = [] }: PredictionDisplayProps) {
  const getStatusIcon = () => {
    if (!prediction) return <Clock className="w-5 h-5 text-muted-foreground" />;
    
    switch (prediction.status) {
      case 'ok':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Loader2 className="w-5 h-5 text-primary animate-spin" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = () => {
    if (!prediction) return null;
    
    switch (prediction.status) {
      case 'ok':
        return <Badge variant="default" className="bg-green-500/10 text-green-500 border-green-500/20">Detected</Badge>;
      case 'pending':
        return <Badge variant="default" className="bg-primary/10 text-primary border-primary/20">Processing</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">Waiting</Badge>;
    }
  };

  const confidencePercentage = prediction?.confidence ? Math.round(prediction.confidence * 100) : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Live Prediction</CardTitle>
        {getStatusBadge()}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-center min-h-[200px]">
          {!prediction ? (
            <div className="text-center">
              <Clock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Waiting for detection...</p>
              <p className="text-sm text-muted-foreground mt-2">Start the webcam to begin</p>
            </div>
          ) : prediction.status === 'pending' ? (
            <div className="text-center">
              <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
              <p className="text-foreground font-medium">Processing frame...</p>
            </div>
          ) : prediction.status === 'error' ? (
            <div className="text-center">
              <AlertCircle className="w-16 h-16 mx-auto mb-4 text-destructive" />
              <p className="text-destructive font-medium">Detection Error</p>
              <p className="text-sm text-muted-foreground mt-2">{prediction.error || 'Unknown error occurred'}</p>
            </div>
          ) : (
            <div className="text-center w-full">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-chart-2/20 border-2 border-primary/30 mb-4">
                  <span className="text-5xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent" data-testid="text-detected-sign">
                    {prediction.label}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Detected Sign</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Confidence</span>
                  <span className="font-semibold text-foreground" data-testid="text-confidence">
                    {confidencePercentage}%
                  </span>
                </div>
                <Progress value={confidencePercentage} className="h-2" />
              </div>
            </div>
          )}
        </div>

        {recentPredictions.length > 0 && (
          <div className="pt-6 border-t border-border">
            <h4 className="text-sm font-semibold mb-3">Recent Predictions</h4>
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
              {recentPredictions.slice(0, 10).map((pred, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover-elevate"
                  data-testid={`prediction-history-${index}`}
                >
                  <div className="flex items-center gap-3">
                    {pred.status === 'ok' ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className="font-medium">{pred.label || 'Unknown'}</span>
                  </div>
                  {pred.confidence !== undefined && (
                    <Badge variant="secondary" className="text-xs">
                      {Math.round(pred.confidence * 100)}%
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
