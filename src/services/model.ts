import fetcher from "../utils/fetcher";
import { API } from "../utils/api-constants";
console.log('Imported API object:', API);

/**
 * Get a model based on a given taskId.
 * @returns Response assets
 */
export type GeneratedModelResponse = {
  id?: string;
  glb_zip?: string;
  obj_zip?: string;
  glb?: string;
  obj?: string;
  taskId?: string;
  message?: string;
  qr_code?: string;
};

export const generatedModel = async (
  taskId: string,
): Promise<GeneratedModelResponse> => {
  try {
    const response = await fetcher<GeneratedModelResponse>(
      `${API.GENERATED_MODEL}?taskId=${taskId}`,
      "GET"
    );

    return response;
  } catch (error: unknown) {
    return { message: error instanceof Error ? error.message : "An unknown error occurred" };
  }
};

export const renderModel = async (
  taskId: string,
): Promise<GeneratedModelResponse> => {
  try {
    console.log('Inside renderModel - API object:', API);
    console.log('Inside renderModel - QR_CODE_RENDER:', API.QR_CODE_RENDER);
    const response = await fetcher<GeneratedModelResponse>(
      `${API.QR_CODE_RENDER}?taskId=${taskId}`,
      "GET"
    );

    return response;
  } catch (error: unknown) {
    console.error('API Error:', error);
    return { message: error instanceof Error ? error.message : "An unknown error occurred" };
  }
};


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

    if(response.status==403 || response.status==401){
      localStorage.removeItem("authToken");
      window.location.reload();
      throw new Error("Session expired, please login again");
    }
    if (!response.ok) {
      const errorResponse = await response.json();
      throw new Error(errorResponse.message || "Something went wrong");
    }

    return await response.json();
  } catch (error: unknown) {
    return { message: error instanceof Error ? error.message : "An unknown error occurred" };
  }
};

/**
 * Generate a texture from a text prompt.
 */
export type GenerateTextureFromTextResponse = {
  taskId?: string;
  message?: string;
};

export const generateTextureFromText = async (
  text: string,
  parentTaskId: string
): Promise<GenerateTextureFromTextResponse> => {
  return fetcher<GenerateTextureFromTextResponse>(
    `${API.GENERATE_TEXTURE_FROM_TEXT}?prompt=${encodeURIComponent(text)}&parentTaskId=${parentTaskId}`,
    "POST",
    { text, parentTaskId }
  );
};

/**
 * Generate a texture from an uploaded image.
 */
export type GenerateTextureFromImageResponse = {
  taskId?: string;
  message?: string;
};

export const generateTextureFromImage = async (
  file: File,
  parentTaskId: string
): Promise<GenerateTextureFromImageResponse> => {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("parentTaskId", parentTaskId);


  const response = await fetch(`${API.GENERATE_TEXTURE_FROM_IMAGE}`, {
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
};