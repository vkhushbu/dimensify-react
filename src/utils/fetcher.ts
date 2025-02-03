const fetcher = async <T>(
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  body?: Record<string, unknown>,
  showMessage?: (msg: string) => void // ✅ Accept message function
): Promise<T> => {
  try {
    const options: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorResponse = await response.json().catch(() => null);
      const errorMessage = errorResponse?.error || "Something went wrong";

      // ✅ Show Ant Design error message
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
