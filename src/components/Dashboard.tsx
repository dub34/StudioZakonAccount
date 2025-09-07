import type { User, FamilyMember, PoliceAppointment, ApplicationStatus } from "../types";

interface DashboardProps {
  user: User;
  familyMembers: FamilyMember[];
  policeAppointments: PoliceAppointment[];
  applicationStatuses: ApplicationStatus[];
}

export function Dashboard(props: DashboardProps) {
  const nextAppointment = () => {
    const upcoming = props.policeAppointments
      .filter(apt => new Date(apt.date) >= new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
    return upcoming;
  };

  const getCurrentStatus = () => {
    const mainApplicantStatus = props.applicationStatuses.find(
      status => status.memberName === `${props.user.firstName} ${props.user.lastName}`
    );
    return mainApplicantStatus?.status || "No status";
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'confirmed': return 'badge-success';
      case 'rescheduled': return 'badge-warning';
      case 'cancelled': return 'badge-error';
      case 'approved': return 'badge-success';
      case 'processing': return 'badge-primary';
      case 'documents_requested': return 'badge-warning';
      case 'rejected': return 'badge-error';
      default: return 'badge-secondary';
    }
  };

  return (
    <div>
      {/* Welcome Header */}
      <div style="margin-bottom: 32px;">
        <h1 style="font-size: 32px; font-weight: 700; color: var(--gray-900); margin-bottom: 8px;">
          Welcome back, {props.user.firstName}! 👋
        </h1>
        <p style="color: var(--gray-600); font-size: 18px;">
          Here's what's happening with your application today
        </p>
      </div>

      {/* Stats Grid */}
      <div class="grid grid-2" style="margin-bottom: 32px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
        <style>
          {`
            @media (max-width: 768px) {
              .stats-grid {
                grid-template-columns: repeat(2, 1fr) !important;
                gap: 12px !important;
              }
            }
            @media (max-width: 480px) {
              .stats-grid {
                grid-template-columns: 1fr !important;
                gap: 12px !important;
              }
            }
          `}
        </style>
        <div class="stats-grid" style="display: contents;">
        <div class="card" style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%); color: white; border: none;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <p style="font-size: 14px; opacity: 0.9; margin-bottom: 8px;">Total Family Members</p>
              <p style="font-size: 32px; font-weight: 700; margin: 0;">{props.familyMembers.length + 1}</p>
            </div>
            <div style="width: 48px; height: 48px; background: rgba(255,255,255,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card" style="background: linear-gradient(135deg, var(--success) 0%, #16a34a 100%); color: white; border: none;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <p style="font-size: 14px; opacity: 0.9; margin-bottom: 8px;">Application Status</p>
              <p style="font-size: 18px; font-weight: 600; margin: 0; text-transform: capitalize;">
                {getCurrentStatus().replace('_', ' ')}
              </p>
            </div>
            <div style="width: 48px; height: 48px; background: rgba(255,255,255,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14,2 14,8 20,8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10,9 9,9 8,9"></polyline>
              </svg>
            </div>
          </div>
        </div>

        <div class="card" style="background: linear-gradient(135deg, var(--accent) 0%, #ea580c 100%); color: white; border: none;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <p style="font-size: 14px; opacity: 0.9; margin-bottom: 8px;">Next Appointment</p>
              <p style="font-size: 16px; font-weight: 600; margin: 0;">
                {nextAppointment() ? nextAppointment()!.date : 'None scheduled'}
              </p>
            </div>
            <div style="width: 48px; height: 48px; background: rgba(255,255,255,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
          </div>
        </div>

        <div class="card" style="background: linear-gradient(135deg, var(--warning) 0%, #d97706 100%); color: white; border: none;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <p style="font-size: 14px; opacity: 0.9; margin-bottom: 8px;">Documents</p>
              <p style="font-size: 18px; font-weight: 600; margin: 0;">4 Uploaded</p>
            </div>
            <div style="width: 48px; height: 48px; background: rgba(255,255,255,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                <polyline points="13,2 13,9 20,9"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div class="grid grid-2" style="margin-bottom: 32px;">
        {/* Profile Card */}
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">👤 Your Profile</h3>
            <p class="card-subtitle">Main applicant information</p>
          </div>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: var(--gray-50); border-radius: var(--radius-sm);">
              <span style="color: var(--gray-600); font-weight: 500;">Full Name</span>
              <span style="font-weight: 600;">{props.user.firstName} {props.user.lastName}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: var(--gray-50); border-radius: var(--radius-sm);">
              <span style="color: var(--gray-600); font-weight: 500;">Email</span>
              <span style="font-weight: 600;">{props.user.email}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: var(--gray-50); border-radius: var(--radius-sm);">
              <span style="color: var(--gray-600); font-weight: 500;">Phone</span>
              <span style="font-weight: 600;">{props.user.phone || "Not provided"}</span>
            </div>
          </div>
        </div>

        {/* Family Members Card */}
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">👨‍👩‍👧‍👦 Family Members</h3>
            <p class="card-subtitle">{props.familyMembers.length} additional members</p>
          </div>
          {props.familyMembers.length === 0 ? (
            <div style="text-align: center; padding: 32px; color: var(--gray-500);">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="margin-bottom: 16px; opacity: 0.5;">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <p>No additional family members</p>
            </div>
          ) : (
            <div style="display: flex; flex-direction: column; gap: 12px;">
              {props.familyMembers.map((member) => (
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; border: 1px solid var(--gray-200); border-radius: var(--radius-sm);">
                  <div>
                    <p style="font-weight: 600; margin-bottom: 4px;">{member.firstName} {member.lastName}</p>
                    <p style="color: var(--gray-600); font-size: 14px; margin: 0; text-transform: capitalize;">{member.relationship}</p>
                  </div>
                  <span class="badge badge-secondary">{member.citizenship}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Next Appointment Card */}
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📅 Next Appointment</h3>
            <p class="card-subtitle">Upcoming police station visit</p>
          </div>
          {nextAppointment() ? (
            <div style="border: 1px solid var(--primary); border-radius: var(--radius-sm); padding: 20px; background: rgba(99, 102, 241, 0.05);">
              <div style="display: flex; justify-content: between; align-items: start; margin-bottom: 16px;">
                <div style="flex: 1;">
                  <p style="font-size: 18px; font-weight: 600; color: var(--gray-900); margin-bottom: 8px;">
                    {nextAppointment()!.date} at {nextAppointment()!.time}
                  </p>
                  <p style="color: var(--gray-600); margin-bottom: 4px;">
                    <strong>Person:</strong> {nextAppointment()!.memberName}
                  </p>
                  <p style="color: var(--gray-600); margin-bottom: 12px;">
                    <strong>Location:</strong> {nextAppointment()!.policeStation}
                  </p>
                </div>
                <span class={`badge ${getStatusBadgeClass(nextAppointment()!.status)}`}>
                  {nextAppointment()!.status}
                </span>
              </div>
              <button class="btn btn-sm btn-secondary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                View All Appointments
              </button>
            </div>
          ) : (
            <div style="text-align: center; padding: 32px; color: var(--gray-500);">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="margin-bottom: 16px; opacity: 0.5;">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <p>No upcoming appointments</p>
            </div>
          )}
        </div>

        {/* Application Status Card */}
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📊 Application Status</h3>
            <p class="card-subtitle">Current processing stage</p>
          </div>
          <div style="text-align: center; padding: 24px;">
            <div style="width: 80px; height: 80px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22,4 12,14.01 9,11.01"></polyline>
              </svg>
            </div>
            <span class={`badge ${getStatusBadgeClass(getCurrentStatus())}`} style="font-size: 14px; padding: 8px 16px;">
              {getCurrentStatus().replace('_', ' ')}
            </span>
            <p style="color: var(--gray-600); margin-top: 12px; font-size: 14px;">
              Last updated: Today
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">⚡ Quick Actions</h3>
          <p class="card-subtitle">Common tasks and navigation</p>
        </div>
        <div class="grid grid-3">
          <button class="btn btn-secondary" style="justify-content: flex-start; padding: 16px; height: auto;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14,2 14,8 20,8"></polyline>
            </svg>
            <div style="text-align: left;">
              <div style="font-weight: 600;">View Documents</div>
              <div style="font-size: 12px; opacity: 0.7;">Manage your files</div>
            </div>
          </button>
          
          <button class="btn btn-secondary" style="justify-content: flex-start; padding: 16px; height: auto;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <div style="text-align: left;">
              <div style="font-weight: 600;">Check Appointments</div>
              <div style="font-size: 12px; opacity: 0.7;">View schedule</div>
            </div>
          </button>
          
          <button class="btn btn-secondary" style="justify-content: flex-start; padding: 16px; height: auto;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <div style="text-align: left;">
              <div style="font-weight: 600;">Update Contact</div>
              <div style="font-size: 12px; opacity: 0.7;">Edit your information</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}