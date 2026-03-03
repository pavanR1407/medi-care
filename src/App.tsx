import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import AppLayout from "@/components/AppLayout";
import LoginPage from "@/pages/LoginPage";
import UserDashboard from "@/pages/user/UserDashboard";
import DoctorDetailsPage from "@/pages/user/DoctorDetailsPage";
import BookAppointmentPage from "@/pages/user/BookAppointmentPage";
import UserAppointments from "@/pages/user/UserAppointments";
import UserProfile from "@/pages/user/UserProfile";
import UserReports from "@/pages/user/UserReports";
import DoctorDashboard from "@/pages/doctor/DoctorDashboard";
import DoctorProfile from "@/pages/doctor/DoctorProfile";
import DoctorAppointments from "@/pages/doctor/DoctorAppointments";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<LoginPage />} />

            {/* User Routes */}
            <Route path="/user/dashboard" element={
              <ProtectedRoute allowedRole="user">
                <AppLayout role="user"><UserDashboard /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/user/doctor/:doctorId" element={
              <ProtectedRoute allowedRole="user">
                <AppLayout role="user"><DoctorDetailsPage /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/user/book/:doctorId" element={
              <ProtectedRoute allowedRole="user">
                <AppLayout role="user"><BookAppointmentPage /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/user/appointments" element={
              <ProtectedRoute allowedRole="user">
                <AppLayout role="user"><UserAppointments /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/user/profile" element={
              <ProtectedRoute allowedRole="user">
                <AppLayout role="user"><UserProfile /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/user/reports" element={
              <ProtectedRoute allowedRole="user">
                <AppLayout role="user"><UserReports /></AppLayout>
              </ProtectedRoute>
            } />

            {/* Doctor Routes */}
            <Route path="/doctor/dashboard" element={
              <ProtectedRoute allowedRole="doctor">
                <AppLayout role="doctor"><DoctorDashboard /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/doctor/profile" element={
              <ProtectedRoute allowedRole="doctor">
                <AppLayout role="doctor"><DoctorProfile /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/doctor/appointments" element={
              <ProtectedRoute allowedRole="doctor">
                <AppLayout role="doctor"><DoctorAppointments /></AppLayout>
              </ProtectedRoute>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
