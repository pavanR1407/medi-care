import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Upload } from "lucide-react";

const reportTypes = [
  { key: "blood", label: "Blood Tests", icon: "🩸" },
  { key: "xray", label: "X-Ray Reports", icon: "🦴" },
  { key: "mri", label: "MRI / CT Scan", icon: "🧠" },
  { key: "other", label: "Other Reports", icon: "📋" },
];

const UserReports: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Test Reports</h1>
        <p className="text-muted-foreground text-sm mt-1">Upload and manage your medical reports</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {reportTypes.map((report) => (
          <Card key={report.key} className="glass-card">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{report.icon}</span>
                <h3 className="font-semibold text-foreground">{report.label}</h3>
              </div>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/30 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Drop files or click to upload</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB</p>
              </div>
              <p className="text-xs text-muted-foreground mt-3">No files uploaded yet</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UserReports;
