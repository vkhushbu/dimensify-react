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
