// Utility class for handling OBJ file
//  uploads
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
    const CHUNK_SIZE = 1024 * 1024; // 1MB chunks
    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
    let lastResponse: UploadModelResponse = { success: false };

    try {
      for (let i = 0; i < totalChunks; i++) {
        const start = i * CHUNK_SIZE;
        const end = Math.min(start + CHUNK_SIZE, file.size);
        const chunk = file.slice(start, end);

        const formData = new FormData();
        formData.append('chunk', chunk, file.name);
        formData.append('chunkNumber', (i + 1).toString());
        formData.append('totalChunks', totalChunks.toString());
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

        lastResponse = await response.json();
        
        if (i === totalChunks - 1 && lastResponse.taskId) {
          config.onUploadComplete(true, lastResponse.taskId);
        }
      }

      return lastResponse;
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