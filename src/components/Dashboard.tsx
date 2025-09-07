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

  return (
    <div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
        <div class="card">
          <h3 style="margin-bottom: 16px; color: #007bff;">Main Applicant</h3>
          <p><strong>Name:</strong> {props.user.firstName} {props.user.lastName}</p>
          <p><strong>Email:</strong> {props.user.email}</p>
          <p><strong>Phone:</strong> {props.user.phone || "Not provided"}</p>
        </div>

        <div class="card">
          <h3 style="margin-bottom: 16px; color: #007bff;">Family Members</h3>
          <p><strong>Total family members in cabinet:</strong> {props.familyMembers.length + 1}</p>
          <ul style="margin-top: 12px; padding-left: 20px;">
            {props.familyMembers.map((member) => (
              <li style="margin-bottom: 4px;">
                {member.firstName} {member.lastName} ({member.relationship})
              </li>
            ))}
          </ul>
        </div>

        <div class="card">
          <h3 style="margin-bottom: 16px; color: #007bff;">Next Police Appointment</h3>
          {nextAppointment() ? (
            <div>
              <p><strong>Date:</strong> {nextAppointment()!.date}</p>
              <p><strong>Time:</strong> {nextAppointment()!.time}</p>
              <p><strong>Person:</strong> {nextAppointment()!.memberName}</p>
              <p><strong>Station:</strong> {nextAppointment()!.policeStation}</p>
              <span 
                class={`status-badge ${nextAppointment()!.status}`}
                style={`
                  display: inline-block;
                  padding: 4px 8px;
                  border-radius: 4px;
                  font-size: 12px;
                  font-weight: bold;
                  text-transform: uppercase;
                  background: ${nextAppointment()!.status === 'confirmed' ? '#d4edda' : 
                              nextAppointment()!.status === 'rescheduled' ? '#fff3cd' : '#f8d7da'};
                  color: ${nextAppointment()!.status === 'confirmed' ? '#155724' : 
                           nextAppointment()!.status === 'rescheduled' ? '#856404' : '#721c24'};
                `}
              >
                {nextAppointment()!.status}
              </span>
            </div>
          ) : (
            <p>No upcoming appointments</p>
          )}
        </div>

        <div class="card">
          <h3 style="margin-bottom: 16px; color: #007bff;">Application Status</h3>
          <p><strong>Current status:</strong></p>
          <span 
            class="status-badge"
            style={`
              display: inline-block;
              padding: 8px 12px;
              border-radius: 4px;
              font-weight: bold;
              text-transform: uppercase;
              margin-top: 8px;
              background: ${getCurrentStatus() === 'approved' ? '#d4edda' : 
                          getCurrentStatus() === 'processing' ? '#cce7ff' : 
                          getCurrentStatus() === 'documents_requested' ? '#fff3cd' : 
                          getCurrentStatus() === 'rejected' ? '#f8d7da' : '#e9ecef'};
              color: ${getCurrentStatus() === 'approved' ? '#155724' : 
                       getCurrentStatus() === 'processing' ? '#004085' : 
                       getCurrentStatus() === 'documents_requested' ? '#856404' : 
                       getCurrentStatus() === 'rejected' ? '#721c24' : '#495057'};
            `}
          >
            {getCurrentStatus().replace('_', ' ')}
          </span>
        </div>
      </div>

      <div class="card" style="margin-top: 20px;">
        <h3 style="margin-bottom: 16px; color: #007bff;">Quick Actions</h3>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <button class="btn" style="background: #17a2b8;">View Documents</button>
          <button class="btn" style="background: #28a745;">Check Appointments</button>
          <button class="btn" style="background: #ffc107; color: #212529;">Update Contact Info</button>
        </div>
      </div>
    </div>
  );
}