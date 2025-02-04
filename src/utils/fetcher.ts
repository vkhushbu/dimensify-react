const fetcher = async <T>(
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  body?: Record<string, unknown>,
  showMessage?: (msg: string) => void // ✅ Accept message function
): Promise<T> => {
  try {
    // Retrieve token from local storage or any authentication state
    const token = localStorage.getItem("authToken");

    const options: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}), // ✅ Include Bearer token if available
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorResponse = await response.json().catch(() => null);
      const errorMessage = errorResponse?.error || errorResponse?.message || "Something went wrong";

      if (showMessage) showMessage(errorMessage);
      throw new Error(`Error: ${errorMessage}`);
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error("API Fetcher Error:", error);
    throw error;
  }
};

export default fetcher;
