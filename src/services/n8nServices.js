const N8N_TRANSCRIBE_URL = import.meta.env.VITE_N8N_TRANSCRIBE_URL;
const N8N_SEND_EMAIL_URL = import.meta.env.VITE_N8N_SEND_EMAIL_URL;
const N8N_GCAL_SYNC_URL = import.meta.env.VITE_N8N_GCAL_SYNC_URL;

export const n8nServices = {
  transcribeMeeting: async (audioPublicUrl, meetingId, ownerId) => {
    if (!N8N_TRANSCRIBE_URL) {
      console.warn("N8N_TRANSCRIBE_URL not set");
      return { success: false, message: "Service not configured" };
    }
    
    try {
      const response = await fetch(N8N_TRANSCRIBE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioUrl: audioPublicUrl, meetingId, ownerId })
      });
      return await response.json();
    } catch (error) {
      console.error("N8N Transcribe Error:", error);
      return { success: false, error };
    }
  },

  sendEmail: async (to, subject, body) => {
    if (!N8N_SEND_EMAIL_URL) {
      console.warn("N8N_SEND_EMAIL_URL not set");
      return { success: false, message: "Service not configured" };
    }

    try {
      const response = await fetch(N8N_SEND_EMAIL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, body })
      });
      return await response.json();
    } catch (error) {
      console.error("N8N Email Error:", error);
      return { success: false, error };
    }
  },

  syncGoogleCalendar: async (taskId, title, start, end, action) => {
    if (!N8N_GCAL_SYNC_URL) {
      console.warn("N8N_GCAL_SYNC_URL not set");
      return { success: false, message: "Service not configured" };
    }

    try {
      const response = await fetch(N8N_GCAL_SYNC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId, title, start, end, action })
      });
      return await response.json();
    } catch (error) {
      console.error("N8N GCal Error:", error);
      return { success: false, error };
    }
  }
};