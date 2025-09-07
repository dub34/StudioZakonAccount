import { createSignal } from "solid-js";
import type { User } from "../types";

interface ContactDataProps {
  user: User;
}

export function ContactData(props: ContactDataProps) {
  const [isEditing, setIsEditing] = createSignal(false);
  const [formData, setFormData] = createSignal({
    phone: props.user.phone || "",
    email: props.user.email || "",
    address: props.user.address || "",
    emergencyContact: "",
    emergencyPhone: "",
  });

  const handleSave = () => {
    // TODO: Implement save functionality with YetiForce API
    console.log("Saving contact data:", formData());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      phone: props.user.phone || "",
      email: props.user.email || "",
      address: props.user.address || "",
      emergencyContact: "",
      emergencyPhone: "",
    });
    setIsEditing(false);
  };

  return (
    <div>
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h3 style="color: #007bff;">Contact Information</h3>
          {!isEditing() ? (
            <button class="btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
          ) : (
            <div style="display: flex; gap: 8px;">
              <button class="btn" onClick={handleSave}>
                Save
              </button>
              <button 
                class="btn" 
                onClick={handleCancel}
                style="background: #6c757d;"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
          <div>
            <h4 style="margin-bottom: 12px; color: #495057;">Primary Contact</h4>
            
            <div class="form-group">
              <label>Phone Number</label>
              {isEditing() ? (
                <input
                  type="tel"
                  value={formData().phone}
                  onInput={(e) => setFormData(prev => ({ ...prev, phone: e.currentTarget.value }))}
                />
              ) : (
                <p style="padding: 12px; background-color: #f8f9fa; border-radius: 4px;">
                  {formData().phone || "Not provided"}
                </p>
              )}
            </div>

            <div class="form-group">
              <label>Email Address</label>
              {isEditing() ? (
                <input
                  type="email"
                  value={formData().email}
                  onInput={(e) => setFormData(prev => ({ ...prev, email: e.currentTarget.value }))}
                />
              ) : (
                <p style="padding: 12px; background-color: #f8f9fa; border-radius: 4px;">
                  {formData().email || "Not provided"}
                </p>
              )}
            </div>

            <div class="form-group">
              <label>Residential Address</label>
              {isEditing() ? (
                <textarea
                  value={formData().address}
                  onInput={(e) => setFormData(prev => ({ ...prev, address: e.currentTarget.value }))}
                  style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; min-height: 80px; resize: vertical;"
                />
              ) : (
                <p style="padding: 12px; background-color: #f8f9fa; border-radius: 4px; min-height: 80px;">
                  {formData().address || "Not provided"}
                </p>
              )}
            </div>
          </div>

          <div>
            <h4 style="margin-bottom: 12px; color: #495057;">Emergency Contact</h4>
            
            <div class="form-group">
              <label>Emergency Contact Name</label>
              {isEditing() ? (
                <input
                  type="text"
                  value={formData().emergencyContact}
                  onInput={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.currentTarget.value }))}
                  placeholder="Full name of emergency contact"
                />
              ) : (
                <p style="padding: 12px; background-color: #f8f9fa; border-radius: 4px;">
                  {formData().emergencyContact || "Not provided"}
                </p>
              )}
            </div>

            <div class="form-group">
              <label>Emergency Contact Phone</label>
              {isEditing() ? (
                <input
                  type="tel"
                  value={formData().emergencyPhone}
                  onInput={(e) => setFormData(prev => ({ ...prev, emergencyPhone: e.currentTarget.value }))}
                  placeholder="Emergency contact phone number"
                />
              ) : (
                <p style="padding: 12px; background-color: #f8f9fa; border-radius: 4px;">
                  {formData().emergencyPhone || "Not provided"}
                </p>
              )}
            </div>
          </div>
        </div>

        {!isEditing() && (
          <div style="margin-top: 16px; padding: 12px; background-color: #e7f3ff; border-radius: 4px;">
            <small style="color: #0056b3;">
              ℹ️ Contact information can be updated once. After initial submission, changes require administrator approval.
            </small>
          </div>
        )}
      </div>
    </div>
  );
}