import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { 
  BarChart3, 
  Users, 
  Award, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Calendar
} from 'lucide-react';

const DashboardSection = () => {
  const { toast } = useToast();
  const [keyMetrics, setKeyMetrics] = useState<any>([
    { title: 'Total Students', value: 0, change: 0 },
    { title: 'Avg. Preparedness', value: 0, change: 0 },
    { title: 'Active Drills', value: 0, change: 0 },
    { title: 'Pending Actions', value: 0, change: 0 },
  ]);
  const [classScores, setClassScores] = useState([
    { class: 'Class 12-A', score: 0, students: 0, status: 'excellent' },
    { class: 'Class 11-B', score: 0, students: 0, status: 'good' },
    { class: 'Class 10-C', score: 0, students: 0, status: 'average' },
    { class: 'Class 9-A', score: 0, students: 0, status: 'excellent' },
    { class: 'Class 8-B', score: 0, students: 0, status: 'good' },
  ]);
  const [recentActivities, setRecentActivities] = useState<any>([
    { title: 'Fire Drill Completed', class: 'Class 10-A', time: '2 hours ago', type: 'success' },
    { title: 'Earthquake Module', class: 'Class 8-B', time: '4 hours ago', type: 'info' },
    { title: 'Safety Assessment', class: 'Class 12-C', time: '1 day ago', type: 'warning' },
    { title: 'Flood Simulation', class: 'Class 9-A', time: '2 days ago', type: 'success' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    setTimeout(() => {
      setKeyMetrics([
        { title: 'Total Students', value: 1247, change: 12 },
        { title: 'Avg. Preparedness', value: 94, change: 0 },
        { title: 'Active Drills', value: 8, change: 0 },
        { title: 'Pending Actions', value: 3, change: 0 },
      ]);
      setClassScores([
        { class: 'Class 12-A', score: 98, students: 32, status: 'excellent' },
        { class: 'Class 11-B', score: 89, students: 28, status: 'good' },
        { class: 'Class 10-C', score: 76, students: 30, status: 'average' },
        { class: 'Class 9-A', score: 94, students: 35, status: 'excellent' },
        { class: 'Class 8-B', score: 82, students: 29, status: 'good' },
      ]);
      setRecentActivities([
        { title: 'Fire Drill Completed', class: 'Class 10-A', time: '2 hours ago', type: 'success' },
        { title: 'Earthquake Module', class: 'Class 8-B', time: '4 hours ago', type: 'info' },
        { title: 'Safety Assessment', class: 'Class 12-C', time: '1 day ago', type: 'warning' },
        { title: 'Flood Simulation', class: 'Class 9-A', time: '2 days ago', type: 'success' }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleViewFullDashboard = () => {
    toast({
      title: "Full Dashboard",
      description: "Advanced analytics dashboard will be opened here",
    });
  };

  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Analytics & Progress
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Administration Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">

            Track preparedness scores, monitor training progress, and manage emergency response protocols
          </p>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {keyMetrics.map((metric, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{metric.title}</p>
                        <p className="text-3xl font-bold text-primary">{metric.value}</p>
                        {metric.title === 'Total Students' && (
                          <p className="text-sm text-safety flex items-center mt-1">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +{metric.change}% this month
                          </p>
                        )}
                        {metric.title === 'Avg. Preparedness' && (
                          <p className="text-sm text-safety flex items-center mt-1">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Excellent
                          </p>
                        )}
                        {metric.title === 'Active Drills' && (
                          <p className="text-sm text-muted-foreground flex items-center mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            This week
                          </p>
                        )}
                        {metric.title === 'Pending Actions' && (
                          <p className="text-sm text-emergency flex items-center mt-1">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Requires attention
                          </p>
                        )}
                      </div>
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        {metric.title === 'Total Students' && <Users className="h-6 w-6 text-primary" />}
                        {metric.title === 'Avg. Preparedness' && <Award className="h-6 w-6 text-safety" />}
                        {metric.title === 'Active Drills' && <BarChart3 className="h-6 w-6 text-warning" />}
                        {metric.title === 'Pending Actions' && <AlertTriangle className="h-6 w-6 text-emergency" />}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Class Progress */}
              <Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Class Preparedness Scores</span>
                  </CardTitle>
                  <CardDescription>
                    Current disaster preparedness levels by class
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {classScores.map((item) => (
                    <div key={item.class} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium">{item.class}</span>
                          <Badge
                            variant={item.status === 'excellent' ? 'default' : 'outline'}
                            className={
                              item.status === 'excellent' ? 'bg-safety/10 text-safety' :
                              item.status === 'good' ? 'bg-primary/10 text-primary' :
                              'bg-warning/10 text-warning'
                            }
                          >
                            {item.students} students
                          </Badge>
                        </div>
                        <span className="font-semibold">{item.score}%</span>
                      </div>
                      <Progress
                        value={item.score}
                        className="h-2"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Recent Activities</span>
                  </CardTitle>
                  <CardDescription>
                    Latest drills and training sessions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <div className={`h-2 w-2 rounded-full ${
                        activity.type === 'success' ? 'bg-safety' :
                        activity.type === 'warning' ? 'bg-warning' :
                        activity.type === 'primary'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.class}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </>
        )}

        <div className="text-center mt-12">
          <Button size="lg" onClick={handleViewFullDashboard}>
            <BarChart3 className="mr-2 h-5 w-5" />
            View Full Dashboard
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
