import type { User, FamilyMember } from "../types";

interface PersonalDataProps {
  user: User;
  familyMembers: FamilyMember[];
}

export function PersonalData(props: PersonalDataProps) {
  return (
    <div>
      <div class="card">
        <h3 style="margin-bottom: 16px; color: #007bff;">Main Applicant</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
          <div>
            <p><strong>Full Name:</strong> {props.user.firstName} {props.user.lastName}</p>
            <p><strong>Username:</strong> {props.user.username}</p>
            <p><strong>Email:</strong> {props.user.email}</p>
            <p><strong>Phone:</strong> {props.user.phone || "Not provided"}</p>
          </div>
          <div>
            <p><strong>Address:</strong> {props.user.address || "Not provided"}</p>
            <p><strong>Date of Birth:</strong> Not available</p>
            <p><strong>Citizenship:</strong> Not available</p>
            <p><strong>Passport Data:</strong> Not available</p>
          </div>
        </div>
        <div style="margin-top: 16px; padding: 12px; background-color: #e7f3ff; border-radius: 4px;">
          <small style="color: #0056b3;">
            ℹ️ Personal data is read-only. Contact administrator for changes.
          </small>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom: 16px; color: #007bff;">Family Members</h3>
        {props.familyMembers.length === 0 ? (
          <p>No family members registered.</p>
        ) : (
          <div style="display: grid; gap: 16px;">
            {props.familyMembers.map((member, index) => (
              <div style="border: 1px solid #ddd; border-radius: 6px; padding: 16px;">
                <h4 style="margin-bottom: 12px; color: #495057;">
                  {member.firstName} {member.lastName}
                </h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 12px;">
                  <div>
                    <p><strong>Date of Birth:</strong> {member.dateOfBirth}</p>
                    <p><strong>Relationship:</strong> {member.relationship}</p>
                  </div>
                  <div>
                    <p><strong>Citizenship:</strong> {member.citizenship}</p>
                    <p><strong>Passport Data:</strong> {member.passportData}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style="margin-top: 16px; padding: 12px; background-color: #e7f3ff; border-radius: 4px;">
          <small style="color: #0056b3;">
            ℹ️ Family member data is read-only. Contact administrator for changes.
          </small>
        </div>
      </div>
    </div>
  );
}