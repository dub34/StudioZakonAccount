import { For } from "solid-js";
import type { PoliceAppointment } from "../types";

interface PoliceAppointmentsProps {
  appointments: PoliceAppointment[];
}

export function PoliceAppointments(props: PoliceAppointmentsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { bg: '#d4edda', color: '#155724' };
      case 'rescheduled':
        return { bg: '#fff3cd', color: '#856404' };
      case 'cancelled':
        return { bg: '#f8d7da', color: '#721c24' };
      default:
        return { bg: '#e9ecef', color: '#495057' };
    }
  };

  const sortedAppointments = () => {
    return [...props.appointments].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  };

  return (
    <div>
      <div class="card">
        <h3 style="margin-bottom: 16px; color: #007bff;">Police Appointments</h3>
        
        {props.appointments.length === 0 ? (
          <p style="text-align: center; padding: 32px; color: #666;">
            No police appointments scheduled.
          </p>
        ) : (
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background-color: #f8f9fa;">
                  <th style="text-align: left; padding: 12px; border-bottom: 2px solid #dee2e6;">
                    Family Member
                  </th>
                  <th style="text-align: left; padding: 12px; border-bottom: 2px solid #dee2e6;">
                    Date & Time
                  </th>
                  <th style="text-align: left; padding: 12px; border-bottom: 2px solid #dee2e6;">
                    Police Station
                  </th>
                  <th style="text-align: left; padding: 12px; border-bottom: 2px solid #dee2e6;">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                <For each={sortedAppointments()}>
                  {(appointment) => {
                    const statusColors = getStatusColor(appointment.status);
                    const isUpcoming = new Date(appointment.date) >= new Date();
                    
                    return (
                      <tr style={`border-bottom: 1px solid #dee2e6; ${isUpcoming ? 'background-color: #f8fff8;' : ''}`}>
                        <td style="padding: 12px; font-weight: 500;">
                          {appointment.memberName}
                        </td>
                        <td style="padding: 12px;">
                          <div>
                            <div style="font-weight: 500;">{appointment.date}</div>
                            <div style="font-size: 14px; color: #666;">{appointment.time}</div>
                          </div>
                        </td>
                        <td style="padding: 12px;">
                          {appointment.policeStation}
                        </td>
                        <td style="padding: 12px;">
                          <span 
                            style={`
                              display: inline-block;
                              padding: 4px 8px;
                              border-radius: 4px;
                              font-size: 12px;
                              font-weight: bold;
                              text-transform: uppercase;
                              background-color: ${statusColors.bg};
                              color: ${statusColors.color};
                            `}
                          >
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    );
                  }}
                </For>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div class="card" style="background-color: #e7f3ff; border-left: 4px solid #007bff;">
        <h4 style="color: #004085; margin-bottom: 8px;">Appointment Information</h4>
        <ul style="color: #004085; padding-left: 20px; margin: 0;">
          <li>Appointments are scheduled by the system based on your application</li>
          <li>You will receive email/SMS notifications for any changes</li>
          <li>Bring all required documents to your appointment</li>
          <li>Arrive 15 minutes early for processing</li>
          <li>Contact support if you need to reschedule</li>
        </ul>
      </div>
    </div>
  );
}