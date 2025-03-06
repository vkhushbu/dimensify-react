// Utility class for handling OBJ file uploads
import { API } from "@/utils/api-constants";

export interface UploadModelResponse {
  taskId?: string;
  message?: string;
  success?: boolean;
}

export class ObjFileUploader {
  static async uploadFile(
    file: File,
    config: {
      onUploadComplete: (success: boolean, taskId?: string) => void;
      onUploadStart: () => void;
    }
  ): Promise<UploadModelResponse> {
    config.onUploadStart();

    try {
      const formData = new FormData();
      // formData.append('file', file);
      formData.append('chunk', file, file.name);
      formData.append('chunkNumber', "1");
      formData.append('totalChunks', "1");
      formData.append('fileName', file.name);

      const response = await fetch(`${API.UPLOAD_OBJ}`, {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken") || ""}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status ${response.status}`);
      }

      const data = await response.json();
      
      if (data.taskId) {
        config.onUploadComplete(true, data.taskId);
      }

      return data;
    } catch (error) {
      console.error('Upload failed:', error);
      config.onUploadComplete(false);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  }
}