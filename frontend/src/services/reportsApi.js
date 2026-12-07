const API_BASE_URL = "http://localhost:8080/api";

async function readResponse(response, fallbackMessage) {
  const responseText = await response.text();

  let data = {};
  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = {};
  }

  if (!response.ok) {
    const message =
      data.detail ||
      data.message ||
      data.title ||
      data.error ||
      responseText ||
      fallbackMessage;

    throw new Error(message);
  }

  return data;
}

export const reportsApi = {
  async list(token) {
    const response = await fetch(`${API_BASE_URL}/reports`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return readResponse(response, "Unable to load your reports.");
  },

  async upload(token, file, title) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);

    const response = await fetch(`${API_BASE_URL}/reports/upload`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    return readResponse(response, "Report upload failed.");
  },

  async analyze(token, reportId, language) {
    const params = new URLSearchParams({
      language,
      consent: "true",
    });

    const response = await fetch(
      `${API_BASE_URL}/reports/${encodeURIComponent(reportId)}/analyze?${params}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return readResponse(response, "Unable to generate the explanation.");
  },

  async getAnalysis(token, reportId) {
    const response = await fetch(
      `${API_BASE_URL}/reports/${encodeURIComponent(reportId)}/analysis`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    // A report without a previous analysis is a normal state.
    if (response.status === 404) {
      return null;
    }

    return readResponse(response, "Unable to load the saved explanation.");
  },
};