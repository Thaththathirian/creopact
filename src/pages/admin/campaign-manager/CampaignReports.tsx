import { Calendar, BarChart3, TrendingUp, FileText } from 'lucide-react';

const CampaignReports = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Campaign Reports</h2>
        <p className="text-muted-foreground">Comprehensive campaign analytics and reporting</p>
      </div>
      
      {/* Coming Soon Card */}
      <div className="card text-center py-16">
        <div className="max-w-md mx-auto">
          <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="h-12 w-12 text-primary" />
          </div>
          
          <h3 className="text-2xl font-bold mb-4">Campaign Reports Coming Soon</h3>
          <p className="text-muted-foreground mb-6">
            We're working on comprehensive reporting features that will provide detailed insights into campaign performance, creator analytics, and ROI metrics.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2 justify-center">
              <TrendingUp size={16} className="text-primary" />
              <span>Performance Analytics</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <Calendar size={16} className="text-primary" />
              <span>Timeline Reports</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <FileText size={16} className="text-primary" />
              <span>Export Options</span>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="text-sm font-medium text-blue-900 mb-2">Expected Features</h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Campaign performance metrics and KPIs</li>
              <li>• Creator engagement and reach analytics</li>
              <li>• ROI calculations and cost analysis</li>
              <li>• Custom date range filtering</li>
              <li>• Export reports in PDF and Excel formats</li>
              <li>• Automated report scheduling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignReports;