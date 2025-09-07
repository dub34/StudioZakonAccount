import { For } from "solid-js";
import type { PoliceAppointment } from "../types";

interface PoliceAppointmentsProps {
  appointments: PoliceAppointment[];
}

export function PoliceAppointments(props: PoliceAppointmentsProps) {
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'confirmed': return 'badge-success';
      case 'rescheduled': return 'badge-warning';
      case 'cancelled': return 'badge-error';
      default: return 'badge-secondary';
    }
  };

  const sortedAppointments = () => {
    return [...props.appointments].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  };

  return (
    <div>
      <div class="card-header" style="margin-bottom: 24px;">
        <h2 class="card-title">📅 Police Appointments</h2>
        <p class="card-subtitle">Manage your scheduled police station visits</p>
      </div>
      
      <div class="card" style="padding: 0; overflow: hidden;">
        {props.appointments.length === 0 ? (
          <div style="text-align: center; padding: 48px; color: var(--gray-500);">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="margin-bottom: 16px; opacity: 0.5;">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <p>No appointments scheduled</p>
          </div>
        ) : (
          <table class="table">
            <thead>
              <tr>
                <th>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    Family Member
                  </div>
                </th>
                <th>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    Date & Time
                  </div>
                </th>
                <th>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Police Station
                  </div>
                </th>
                <th>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 6v6l4 2"></path>
                    </svg>
                    Status
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <For each={sortedAppointments()}>
                {(appointment) => {
                  const isUpcoming = new Date(appointment.date) >= new Date();
                  
                  return (
                    <tr style={isUpcoming ? "background: rgba(99, 102, 241, 0.02); border-left: 3px solid var(--primary);" : ""}>
                      <td data-label="Family Member">
                        <div style="display: flex; align-items: center; gap: 12px;">
                          <div style="width: 32px; height: 32px; background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 12px;">
                            {appointment.memberName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span style="font-weight: 500;">{appointment.memberName}</span>
                        </div>
                      </td>
                      <td data-label="Date & Time">
                        <div>
                          <p style="font-weight: 600; margin-bottom: 4px; color: var(--gray-900);">
                            {appointment.date}
                          </p>
                          <p style="font-size: 14px; color: var(--gray-600); margin: 0;">
                            {appointment.time}
                          </p>
                        </div>
                      </td>
                      <td data-label="Police Station">
                        <span style="color: var(--gray-700);">{appointment.policeStation}</span>
                      </td>
                      <td data-label="Status">
                        <div style="display: flex; flex-direction: column; gap: 4px;">
                          <span class={`badge ${getStatusBadgeClass(appointment.status)}`}>
                            {appointment.status}
                          </span>
                          {isUpcoming && (
                            <span style="font-size: 12px; color: var(--primary); font-weight: 500;">
                              • Upcoming
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                }}
              </For>
            </tbody>
          </table>
        )}
      </div>

      <div class="info-box info-box-primary" style="margin-top: 24px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 12px; flex-shrink: 0;">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 6v6l4 2"></path>
        </svg>
        <div>
          <h4 style="color: var(--primary); margin-bottom: 8px; font-weight: 600;">Appointment Guidelines</h4>
          <ul style="color: var(--primary); padding-left: 20px; margin: 0; opacity: 0.9;">
            <li>Appointments are scheduled automatically based on your application status</li>
            <li>You will receive email/SMS notifications for any changes</li>
            <li>Bring all required documents to your appointment</li>
            <li>Arrive 15 minutes early for processing</li>
            <li>Contact support if you need to reschedule</li>
          </ul>
        </div>
      </div>
    </div>
  );
}