import fetcher from "../utils/fetcher";
import { API } from "@/utils";

/**
 * Generate a model based on a given prompt.
 * @param prompt - The prompt to generate the 3D model
 * @param showMessage - Optional function to show error messages
 * @returns Response data or an error
 */
export type GenerateModelResponse = {
  taskId?: string;
  message?: string;
};

export const generateModel = async (
  prompt: string,
  showMessage?: (msg: string) => void
): Promise<GenerateModelResponse> => {
  try {
    const response = await fetcher<GenerateModelResponse>(
      `${API.GENERATE_MODEL}${prompt}`,
      "POST",
      { prompt },
      showMessage
    );

    return response;
  } catch (error: unknown) {
    return { message: error instanceof Error ? error.message : "An unknown error occurred" };
  }
};

/**
 * Generate a model based on an uploaded image.
 * @param file - The image file to upload
 * @param showMessage - Optional function to show error messages
 * @returns Response data or an error
 */
export type GenerateModelFromImageResponse = {
  taskId?: string;
  message?: string;
};

export const generateModelFromImage = async (
  file: File
): Promise<GenerateModelFromImageResponse> => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`${API.GENERATE_MODEL_FROM_IMAGE}`, {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken") || ""}`,
      },
    });

    if (!response.ok) {
      const errorResponse = await response.json();
      throw new Error(errorResponse.message || "Something went wrong");
    }

    return await response.json();
  } catch (error: unknown) {
    return { message: error instanceof Error ? error.message : "An unknown error occurred" };
  }
};
