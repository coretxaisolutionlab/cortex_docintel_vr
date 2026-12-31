export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.detail || errorData.message || `API Error: ${response.status}`
    );
  }

  return response.json();
}

export async function uploadDocument(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest("/documents/upload", {
    method: "POST",
    body: formData,
  });
}

export async function getDocuments() {
  return apiRequest("/documents");
}

export async function summarizeFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest<{ summary?: string; result?: string }>("/summary/summarize", {
    method: "POST",
    body: formData,
  });
}

export async function extractFromFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest<{ extracted_data?: unknown; data?: unknown }>(
    "/extraction/extract",
    {
      method: "POST",
      body: formData,
    }
  );
}

export async function compareFiles(file1: File, file2: File) {
  const formData = new FormData();
  formData.append("file1", file1);
  formData.append("file2", file2);

  return apiRequest<{ comparison?: string; result?: string }>(
    "/comparison/compare",
    {
      method: "POST",
      body: formData,
    }
  );
}

export async function chatWithDocument(documentId: string, question: string) {
  return apiRequest("/qa/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ document_id: documentId, question }),
  });
}

export async function generateFlashcardsFromFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest<{ flashcards?: unknown; cards?: unknown; result?: unknown }>(
    "/flashcards",
    {
      method: "POST",
      body: formData,
    }
  );
}

export async function generateKeyPointsFromFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest<{
    points?: unknown;
    key_points?: unknown;
    keyPoints?: unknown;
    result?: unknown;
  }>("/key-points", {
    method: "POST",
    body: formData,
  });
}

export async function generateQuizFromFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest<{ questions?: unknown; quiz?: unknown; result?: unknown }>(
    "/quiz",
    {
      method: "POST",
      body: formData,
    }
  );
}
