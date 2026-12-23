import React, { useState } from "react";

import { TELEBOOK_CONFIG } from "../config.js";
import { API_BASE } from "../shop/config.js";

const styles = `
  .telebook-delete {
    min-height: 100vh;
    background-color: #f4f6f8;
    color: #1a1a1a;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }

  .telebook-delete *,
  .telebook-delete *::before,
  .telebook-delete *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: inherit;
  }

  .telebook-delete .form-container {
    background: #ffffff;
    width: 100%;
    max-width: 520px;
    padding: 32px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }

  .telebook-delete .brand-title {
    font-size: 24px;
    font-weight: 700;
    color: #0088cc;
    margin-bottom: 4px;
  }

  .telebook-delete .form-title {
    font-size: 18px;
    font-weight: 600;
    color: #222222;
    margin-bottom: 6px;
  }

  .telebook-delete .effective-date {
    font-size: 12px;
    color: #666666;
    margin-bottom: 20px;
  }

  .telebook-delete .warning-box {
    background-color: #fff2f2;
    border-left: 4px solid #e53e3e;
    padding: 12px 16px;
    border-radius: 6px;
    margin-bottom: 24px;
  }

  .telebook-delete .warning-box p {
    font-size: 13px;
    color: #9b2c2c;
    line-height: 1.5;
  }

  .telebook-delete .form-group {
    margin-bottom: 18px;
  }

  .telebook-delete label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: #4a5568;
    margin-bottom: 6px;
  }

  .telebook-delete input[type="text"],
  .telebook-delete input[type="email"],
  .telebook-delete input[type="tel"],
  .telebook-delete select,
  .telebook-delete textarea {
    width: 100%;
    padding: 10px 14px;
    font-size: 14px;
    border: 1px solid #cbd5e0;
    border-radius: 6px;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .telebook-delete input:focus,
  .telebook-delete select:focus,
  .telebook-delete textarea:focus {
    border-color: #0088cc;
  }

  .telebook-delete textarea {
    resize: vertical;
    min-height: 70px;
  }

  .telebook-delete .checkbox-group {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 12px;
  }

  .telebook-delete .checkbox-group input {
    margin-top: 3px;
    accent-color: #e53e3e;
  }

  .telebook-delete .checkbox-group label {
    font-size: 13px;
    font-weight: normal;
    color: #4a5568;
    line-height: 1.4;
  }

  .telebook-delete .button-group {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }

  .telebook-delete .btn {
    flex: 1;
    padding: 12px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    text-align: center;
    transition: background-color 0.2s ease;
  }

  .telebook-delete .btn-cancel {
    background-color: #edf2f7;
    color: #4a5568;
    text-decoration: none;
  }

  .telebook-delete .btn-cancel:hover {
    background-color: #e2e8f0;
  }

  .telebook-delete .btn-delete {
    background-color: #e53e3e;
    color: #ffffff;
  }

  .telebook-delete .btn-delete:hover:not(:disabled) {
    background-color: #c53030;
  }

  .telebook-delete .btn-delete:disabled {
    background-color: #f5a3a3;
    cursor: not-allowed;
  }
`;

export default function DeleteAccount() {
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    reason: "",
    ackMessages: false,
    ackIrreversible: false,
  });
  const [state, setState] = useState(""); // "", "sending", "sent", "email"

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const body = `Please delete my Telebook account.\n\nName: ${form.fullName}\nRegistered mobile number: ${form.mobile}\nReason: ${form.reason || "-"}`;
  const mailto = `mailto:${TELEBOOK_CONFIG.supportEmail}?subject=${encodeURIComponent(
    "Delete my Telebook account"
  )}&body=${encodeURIComponent(body)}`;

  // Page khud kuch delete nahi karta — request admin ke paas jaati hai.
  // Server tak na pahunche to bhari hui email ka raasta.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch(`${API_BASE}/api/account-deletion/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.fullName, mobile: form.mobile, reason: form.reason }),
      });
      if (!res.ok) throw new Error();
      setState("sent");
    } catch {
      setState("email");
      window.location.href = mailto;
    }
  };

  const canSubmit =
    form.ackMessages && form.ackIrreversible && state !== "sending" && state !== "sent";

  return (
    <div className="telebook-delete">
      <style>{styles}</style>

      <div className="form-container">
        <div className="brand-title">Telebook</div>
        <div className="effective-date">A Telebook Services app</div>
        <h1 className="form-title">Request Account Deletion</h1>
        <div className="effective-date">Effective Date: December 23, 2026</div>

        <div className="warning-box">
          <p>
            <strong>Fastest way:</strong> in the app, open Settings → Delete Account. If you no
            longer have the app, send us a request below. We confirm the account is yours and delete
            it within 30 days. Deletion is permanent.
          </p>
        </div>

        <div className="warning-box">
          <p>
            <strong>Removed:</strong> name, mobile number, profile photo, about text, city, status
            updates, synced contacts, blocked list, notification tokens, group/channel membership,
            and the messages, photos, videos, files, channel posts and broadcasts you sent.
          </p>
          <p>
            <strong>Kept:</strong> copies that other users forwarded, and purchase, report, call,
            security and server log records needed for legal, safety and fraud-prevention reasons.
            Details are in the{" "}
            <a href="/privacy#delete-account">Privacy Policy</a>.
          </p>
        </div>

        {state === "sent" && (
          <div className="warning-box" role="status">
            <p>
              <strong>Request received.</strong> We will contact you to confirm the account is
              yours and delete it within 30 days.
            </p>
          </div>
        )}
        {state === "email" && (
          <div className="warning-box" role="status">
            <p>
              <strong>One more step:</strong> we could not submit the form, so your email app
              should open with the request filled in. Press <strong>Send</strong> there. If nothing
              opened, <a href={mailto}>click here</a> or email {TELEBOOK_CONFIG.supportEmail} with
              your registered mobile number.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="e.g. John Doe"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="mobile">Registered Mobile Number</label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              placeholder="10 digit mobile number"
              pattern="(\+91)?[6-9][0-9]{9}"
              value={form.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reason">Reason for leaving (Optional)</label>
            <select id="reason" name="reason" value={form.reason} onChange={handleChange}>
              <option value="" disabled>
                Select a reason
              </option>
              <option value="privacy">Privacy concerns</option>
              <option value="not_using">I don't use Telebook anymore</option>
              <option value="second_account">I have another account</option>
              <option value="too_distracting">Too distracting / taking too much time</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group" style={{ marginTop: "20px" }}>
            <div className="checkbox-group">
              <input
                type="checkbox"
                id="ackMessages"
                name="ackMessages"
                checked={form.ackMessages}
                onChange={handleChange}
                required
              />
              <label htmlFor="ackMessages">
                I understand that the messages, photos and files I sent will be permanently
                deleted.
              </label>
            </div>

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="ackIrreversible"
                name="ackIrreversible"
                checked={form.ackIrreversible}
                onChange={handleChange}
                required
              />
              <label htmlFor="ackIrreversible">
                I understand that I cannot recover my Telebook account after it is deleted.
              </label>
            </div>
          </div>

          <div className="button-group">
            <button type="button" className="btn btn-cancel" onClick={() => window.history.back()}>
              Cancel
            </button>
            <button type="submit" className="btn btn-delete" disabled={!canSubmit}>
              Send Deletion Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
