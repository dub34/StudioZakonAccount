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
        <header style="padding: 16px 0; margin-bottom: 24px; border-bottom: 1px solid var(--gray-200);">
          {/* Desktop Header */}
          <div style="display: flex; justify-content: space-between; align-items: center;" class="desktop-header">
            <div style="display: flex; align-items: center; gap: 16px;">
              <div style="width: 40px; height: 40px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                  <path d="M9 12l2 2 4-4"></path>
                  <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"></path>
                  <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"></path>
                  <path d="M12 21c0-1-1-3-3-3s-3 2-3 3 1 3 3 3 3-2 3-3"></path>
                  <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3"></path>
                </svg>
              </div>
              <div>
                <h1 style="font-size: 24px; font-weight: 700; color: var(--gray-900); margin: 0; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                  YetiForce Cabinet
                </h1>
                <p style="color: var(--gray-500); font-size: 14px; margin: 0;">Personal Application Portal</p>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 20px;">
              <div style="display: flex; align-items: center; gap: 12px; padding: 8px 16px; background: var(--gray-50); border-radius: var(--radius); border: 1px solid var(--gray-200);">
                <div style="width: 32px; height: 32px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 14px;">
                  {user()?.firstName?.charAt(0)}{user()?.lastName?.charAt(0)}
                </div>
                <div>
                  <p style="font-weight: 600; color: var(--gray-900); margin: 0; font-size: 14px;">
                    {user()?.firstName} {user()?.lastName}
                  </p>
                  <p style="color: var(--gray-500); margin: 0; font-size: 12px;">Main Applicant</p>
                </div>
              </div>
              <button class="btn btn-error btn-sm" onClick={logout}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16,17 21,12 16,7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                Logout
              </button>
            </div>
          </div>

          {/* Mobile Header */}
          <div style="display: none;" class="mobile-header">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    <path d="M9 12l2 2 4-4"></path>
                    <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"></path>
                    <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"></path>
                    <path d="M12 21c0-1-1-3-3-3s-3 2-3 3 1 3 3 3 3-2 3-3"></path>
                    <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3"></path>
                  </svg>
                </div>
                <div>
                  <h1 style="font-size: 18px; font-weight: 700; color: var(--gray-900); margin: 0; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    YetiForce
                  </h1>
                </div>
              </div>
              <button class="btn btn-error btn-sm" onClick={logout} style="padding: 8px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16,17 21,12 16,7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--gray-50); border-radius: var(--radius); border: 1px solid var(--gray-200);">
              <div style="width: 32px; height: 32px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 14px;">
                {user()?.firstName?.charAt(0)}{user()?.lastName?.charAt(0)}
              </div>
              <div style="flex: 1;">
                <p style="font-weight: 600; color: var(--gray-900); margin: 0; font-size: 14px;">
                  {user()?.firstName} {user()?.lastName}
                </p>
                <p style="color: var(--gray-500); margin: 0; font-size: 12px;">Main Applicant</p>
              </div>
            </div>
          </div>
        </header>

        {isLoading() ? (
          <div class="card" style="text-align: center; padding: 48px;">
            <div style="display: inline-block; width: 32px; height: 32px; border: 3px solid var(--gray-200); border-top: 3px solid var(--primary); border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 16px;"></div>
            <p style="color: var(--gray-600); font-size: 16px;">Loading your data...</p>
          </div>
        ) : (
          <>
            <nav class="tabs" style="margin-bottom: 40px;">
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