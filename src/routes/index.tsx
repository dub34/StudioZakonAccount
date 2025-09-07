import { createSignal, onMount } from "solid-js";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { useAuth } from "../lib/auth";
import { getFamilyMembers, getPoliceAppointments, getApplicationStatuses } from "../lib/api";
import { Dashboard } from "../components/Dashboard";
import { PersonalData } from "../components/PersonalData";
import { ContactData } from "../components/ContactData";
import { Documents } from "../components/Documents";
import { PoliceAppointments } from "../components/PoliceAppointments";
import { ApplicationStatuses } from "../components/ApplicationStatuses";
import type { FamilyMember, PoliceAppointment, ApplicationStatus } from "../types";

export default function Home() {
  const [activeTab, setActiveTab] = createSignal("dashboard");
  const [familyMembers, setFamilyMembers] = createSignal<FamilyMember[]>([]);
  const [policeAppointments, setPoliceAppointments] = createSignal<PoliceAppointment[]>([]);
  const [applicationStatuses, setApplicationStatuses] = createSignal<ApplicationStatus[]>([]);
  const [isLoading, setIsLoading] = createSignal(true);

  const { user, logout } = useAuth();

  onMount(async () => {
    try {
      const [family, appointments, statuses] = await Promise.all([
        getFamilyMembers(),
        getPoliceAppointments(),
        getApplicationStatuses(),
      ]);
      
      setFamilyMembers(family);
      setPoliceAppointments(appointments);
      setApplicationStatuses(statuses);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setIsLoading(false);
    }
  });

  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "personal", label: "Personal Data" },
    { id: "contact", label: "Contact Data" },
    { id: "documents", label: "Documents" },
    { id: "appointments", label: "Police Appointments" },
    { id: "statuses", label: "Application Status" },
  ];

  const renderTabContent = () => {
    switch (activeTab()) {
      case "dashboard":
        return (
          <Dashboard
            user={user()!}
            familyMembers={familyMembers()}
            policeAppointments={policeAppointments()}
            applicationStatuses={applicationStatuses()}
          />
        );
      case "personal":
        return <PersonalData user={user()!} familyMembers={familyMembers()} />;
      case "contact":
        return <ContactData user={user()!} />;
      case "documents":
        return <Documents />;
      case "appointments":
        return <PoliceAppointments appointments={policeAppointments()} />;
      case "statuses":
        return <ApplicationStatuses statuses={applicationStatuses()} />;
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <ProtectedRoute>
      <div class="container">
        <header style="display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid #ddd; margin-bottom: 24px;">
          <h1>User Cabinet</h1>
          <div style="display: flex; align-items: center; gap: 16px;">
            <span>Welcome, {user()?.firstName} {user()?.lastName}</span>
            <button class="btn" onClick={logout} style="background: #dc3545;">
              Logout
            </button>
          </div>
        </header>

        {isLoading() ? (
          <div class="card">
            <p>Loading your data...</p>
          </div>
        ) : (
          <>
            <nav class="tabs">
              {tabs.map((tab) => (
                <button
                  class={`tab ${activeTab() === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <main>{renderTabContent()}</main>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}