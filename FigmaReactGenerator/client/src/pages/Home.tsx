import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Brain, 
  Activity, 
  Target, 
  Clock, 
  BarChart3, 
  Monitor,
  Wifi,
  Camera,
  Cpu,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Detection Accuracy', value: '87%', icon: Target },
    { label: 'Processing Time', value: '<50ms', icon: Clock },
    { label: 'Signs Supported', value: '500+', icon: BarChart3 },
    { label: 'Real-time Processing', value: '30fps', icon: Activity },
  ];

  const features = [
    {
      icon: Target,
      title: 'YOLOv8 Object Detection',
      description: 'Advanced computer vision for precise hand gesture and sign detection with real-time bounding box tracking and pose estimation.',
    },
    {
      icon: Brain,
      title: 'LSTM Sequence Learning',
      description: 'Long Short-Term Memory networks analyze temporal patterns in sign sequences for improved accuracy and context understanding.',
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Optimized inference pipeline with GPU acceleration delivers instantaneous results without compromising detection quality.',
    },
  ];

  const modelMetrics = [
    { category: 'ASL Alphabet', accuracy: 92 },
    { category: 'Common Words', accuracy: 87 },
    { category: 'Complex Phrases', accuracy: 79 },
  ];

  const systemMetrics = [
    { label: 'Inference Time', value: '45ms' },
    { label: 'Frame Rate', value: '30 FPS' },
    { label: 'Memory Usage', value: '2.1 GB' },
  ];

  const requirements = {
    minimum: [
      'Modern web browser with WebRTC support',
      '720p webcam or higher',
      '4GB RAM minimum',
      'Stable internet connection',
    ],
    recommended: [
      'Chrome/Firefox latest version',
      '1080p webcam with good lighting',
      '8GB+ RAM for optimal performance',
      'Dedicated GPU (optional)',
    ],
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Badge variant="secondary" className="mb-6 gap-2" data-testid="badge-tech">
            <Zap className="w-3 h-3" />
            Advanced AI Technology
          </Badge>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent leading-tight">
            Real-time Sign Language
            <br />
            Detection System
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            State-of-the-art YOLOv8 + LSTM neural network for accurate, real-time sign language recognition 
            with 87% accuracy and sub-50ms processing time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/detection" data-testid="link-hero-start">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity text-base px-8" data-testid="button-hero-start-detection">
                Start Detection
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="gap-2 text-base px-8" data-testid="button-hero-view-demo">
              View Demo
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="hover-elevate transition-all" data-testid={`stat-card-${index}`}>
                <CardContent className="p-6 text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent mb-1" data-testid={`stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Cutting-edge Technology</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our advanced AI system combines computer vision and deep learning for unparalleled sign language detection performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate transition-all" data-testid={`feature-card-${index}`}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Performance Metrics</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real-world performance benchmarks from our production system
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card data-testid="card-model-accuracy">
              <CardHeader>
                <CardTitle className="text-2xl">Model Accuracy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {modelMetrics.map((metric, index) => (
                  <div key={index} className="space-y-2" data-testid={`model-metric-${index}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium" data-testid={`model-metric-category-${index}`}>{metric.category}</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent" data-testid={`model-metric-accuracy-${index}`}>
                        {metric.accuracy}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-chart-2 transition-all duration-500"
                        style={{ width: `${metric.accuracy}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card data-testid="card-system-performance">
              <CardHeader>
                <CardTitle className="text-2xl">System Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {systemMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50" data-testid={`system-metric-${index}`}>
                    <span className="text-muted-foreground" data-testid={`system-metric-label-${index}`}>{metric.label}</span>
                    <span className="text-2xl font-bold" data-testid={`system-metric-value-${index}`}>{metric.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">System Requirements</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card data-testid="card-minimum-requirements">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Monitor className="w-6 h-6 text-primary" />
                  Minimum Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {requirements.minimum.map((req, index) => (
                  <div key={index} className="flex items-start gap-3" data-testid={`min-requirement-${index}`}>
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground" data-testid={`min-requirement-text-${index}`}>{req}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card data-testid="card-recommended-requirements">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Cpu className="w-6 h-6 text-chart-2" />
                  Recommended
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {requirements.recommended.map((req, index) => (
                  <div key={index} className="flex items-start gap-3" data-testid={`rec-requirement-${index}`}>
                    <CheckCircle2 className="w-5 h-5 text-chart-2 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground" data-testid={`rec-requirement-text-${index}`}>{req}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Experience AI-Powered Sign Language Detection?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Start detecting sign language in real-time with our advanced YOLOv8 + LSTM system. 
            No installation required - runs directly in your browser.
          </p>
          <Link href="/detection" data-testid="link-footer-launch">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity text-base px-8" data-testid="button-footer-launch-detection">
              Launch Detection System
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
