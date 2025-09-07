import { For } from "solid-js";
import type { ApplicationStatus } from "../types";

interface ApplicationStatusesProps {
  statuses: ApplicationStatus[];
}

export function ApplicationStatuses(props: ApplicationStatusesProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received':
        return { bg: '#cce7ff', color: '#004085' };
      case 'processing':
        return { bg: '#fff3cd', color: '#856404' };
      case 'documents_requested':
        return { bg: '#fde2e7', color: '#721c24' };
      case 'approved':
        return { bg: '#d4edda', color: '#155724' };
      case 'rejected':
        return { bg: '#f8d7da', color: '#721c24' };
      default:
        return { bg: '#e9ecef', color: '#495057' };
    }
  };

  const formatStatus = (status: string) => {
    return status.replace(/_/g, ' ').toUpperCase();
  };

  return (
    <div>
      <For each={props.statuses}>
        {(application) => {
          const statusColors = getStatusColor(application.status);
          
          return (
            <div class="card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h3 style="color: #007bff; margin: 0;">
                  {application.memberName}
                </h3>
                <span 
                  style={`
                    padding: 8px 12px;
                    border-radius: 4px;
                    font-size: 14px;
                    font-weight: bold;
                    background-color: ${statusColors.bg};
                    color: ${statusColors.color};
                  `}
                >
                  {formatStatus(application.status)}
                </span>
              </div>

              <p style="margin-bottom: 20px; color: #666;">
                <strong>Last Updated:</strong> {application.lastUpdate}
              </p>

              <h4 style="margin-bottom: 12px; color: #495057;">Status History</h4>
              <div style="border-left: 3px solid #007bff; padding-left: 20px;">
                <For each={application.history}>
                  {(historyItem, index) => (
                    <div style={`margin-bottom: 16px; ${index() === 0 ? 'border-bottom: 1px solid #dee2e6; padding-bottom: 16px;' : ''}`}>
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                        <span style="font-weight: 500; color: #007bff;">
                          {formatStatus(historyItem.status)}
                        </span>
                        <span style="font-size: 14px; color: #666;">
                          {historyItem.date}
                        </span>
                      </div>
                      {historyItem.comment && (
                        <p style="margin: 0; font-size: 14px; color: #666;">
                          {historyItem.comment}
                        </p>
                      )}
                    </div>
                  )}
                </For>
              </div>

              {application.status === 'documents_requested' && (
                <div style="margin-top: 16px; padding: 12px; background-color: #fff3cd; border-radius: 4px; border-left: 4px solid #ffc107;">
                  <strong style="color: #856404;">Action Required:</strong>
                  <p style="margin: 4px 0 0 0; color: #856404;">
                    Additional documents are needed. Please upload the required documents in the Documents section.
                  </p>
                </div>
              )}

              {application.status === 'approved' && (
                <div style="margin-top: 16px; padding: 12px; background-color: #d4edda; border-radius: 4px; border-left: 4px solid #28a745;">
                  <strong style="color: #155724;">Congratulations!</strong>
                  <p style="margin: 4px 0 0 0; color: #155724;">
                    Your application has been approved. You will receive further instructions via email.
                  </p>
                </div>
              )}

              {application.status === 'rejected' && (
                <div style="margin-top: 16px; padding: 12px; background-color: #f8d7da; border-radius: 4px; border-left: 4px solid #dc3545;">
                  <strong style="color: #721c24;">Application Rejected</strong>
                  <p style="margin: 4px 0 0 0; color: #721c24;">
                    Unfortunately, your application has been rejected. Please contact support for more information.
                  </p>
                </div>
              )}
            </div>
          );
        }}
      </For>

      {props.statuses.length === 0 && (
        <div class="card">
          <p style="text-align: center; padding: 32px; color: #666;">
            No application statuses available.
          </p>
        </div>
      )}

      <div class="card" style="background-color: #e7f3ff; border-left: 4px solid #007bff;">
        <h4 style="color: #004085; margin-bottom: 8px;">Status Information</h4>
        <ul style="color: #004085; padding-left: 20px; margin: 0;">
          <li><strong>Received:</strong> Your application has been received and is in queue</li>
          <li><strong>Processing:</strong> Your application is currently under review</li>
          <li><strong>Documents Requested:</strong> Additional documents are required</li>
          <li><strong>Approved:</strong> Your application has been approved</li>
          <li><strong>Rejected:</strong> Your application has been rejected</li>
        </ul>
      </div>
    </div>
  );
}