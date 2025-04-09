"use client";
// make responsive
import { useCallback, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  // ClearButton,
  Container,
  DividerLine,
  FlexBox,
  PrimaryButton,
  LinkButton
} from "@/components";
import { CustomInput } from "@/components/form-elements";
import Format from "@/icons/format";
import Magic from "@/icons/magic";
import Image from "next/image";
import styled from "styled-components";
import {
  generateModel,
  generateModelFromImage,
  generateTextureFromText,
  generateTextureFromImage,
  generatedModel,
  renderModel
} from "@/services/model";
import { useMessage } from "@/context/message-context";
import { HrLine } from "@/components/common";
import DragDropUpload, { DragDropUploadRef } from "@/components/drag-drop-upload";
import Edit from "@/icons/edit";
import ModelViewer from "@/components/model-viewer";
import { getGlbUrl, getGlbZipUrl, getObjZipUrl } from "@/utils/helper";
import TextureDragDrop from "@/components/texture-drag-drop";
import { ObjFileUploader, UploadModelResponse } from "@/components/obj-file-upload";
import DownloadCard from "@/components/download-card";
import Download from "@/icons/download";
import { checkCredits } from "@/utils/check-credits";
import { checkAuth, setAuthModalCallback } from '@/utils/auth-check';
import { notification, App, Spin } from 'antd';
import { LoadingOutlined, DeleteOutlined } from '@ant-design/icons';
import { API } from "@/utils";



const RelativeContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`;


const CenteredData = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  transform: translate(-50%, -50%);
`;

const ResponsiveContainer = styled(Container)`
  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const ResponsiveFlexBox = styled(FlexBox)`
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 30px;
    
    & > div {
      width: 100% !important;
      height: auto !important;
    }
  }
`;

const SpinnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: ${props => props.theme.token.colorPrimary};
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 59, 48, 0.8);
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1000;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 59, 48, 1);
    transform: scale(1.1);
  }
`;

const ResponsiveImage = styled(Image)`
  @media (max-width: 480px) {
    width: 340px !important;
    height: 500px !important;
  }
`;

const QRCodeContainer = styled.div`
  position: absolute;
  bottom: 10px;
  left: 10px;
  z-index: 1000;
  background: white;
  padding: 5px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  
  img {
    width: 80px;
    height: 80px;
  }
`;

export default function Community() {
  const { showMessage } = useMessage();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null); // Add imagePreview state
  const [jobId, setJobId] = useState<string | null>(null);
  const [glbUrl, setGlbUrl] = useState<string | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [texturePrompt, setTexturePrompt] = useState("");
  const [textureImage, setTextureImage] = useState<File | null>(null);
  const [polling, setPolling] = useState<NodeJS.Timeout | null>(null);
  const [activeSection, setActiveSection] = useState<"generate" | "edit">("generate");
  const [textureImagePreview, setTextureImagePreview] = useState<string | null>(null);
  // const router = useRouter();
  // const { imageSrc } = router.query;
  const searchParams = useSearchParams();
  const imageSrc = searchParams.get("imageSrc");

  const [isObjUploading, setIsObjUploading] = useState(false);
  const [showModelViewer, setShowModelViewer] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState('fbx');

  // Add these state variables
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);

  const { notification: antNotification } = App.useApp();  // Get notification from App context

  // Add one state for tracking generation
  const [isGenerating, setIsGenerating] = useState(false);

  // Add a new state for button disable
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  // Add these handlers
  const handleObjUploadStart = useCallback(() => {
    setShowModelViewer(false);
    setTextureImage(null);
    setTextureImagePreview(null);  // Clear texture preview
    setGlbUrl(null);  
    // Clear any existing polling
    if (polling) {
      clearInterval(polling);
      setPolling(null);
    }
    setJobId(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("taskId");
    }
  }, [polling]);
  
  const updateGenerationsCount = async () => {
    const authToken = localStorage.getItem('authToken');
    try {
      const response = await fetch(`${API.backendBase}/profile`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      if(response.status === 401 || response.status === 403) {
        localStorage.removeItem("authToken");
        window.location.reload();
        throw new Error("Session expired, please login again");
      }
      const data = await response.json();
      if (data.data?.generationLeft !== undefined) {
        // Assuming you have access to the Header component's state
        // You might need to use a global state management solution or context
        window.dispatchEvent(new CustomEvent('updateGenerations', { 
          detail: data.data.generationLeft 
        }));
      }
    } catch (error) {
      console.error('Error updating generations count:', error);
    }
  };

  const handleGeneratedModel = useCallback(async () => {
    if (!jobIdRef.current) return;
    try {
      antNotification.info({
        message: "Model is generating",
        duration: 1.5,
        key: 'generating-model'
      });
      
      const response = await generatedModel(jobIdRef.current);
      
      if (response.glb) {
        const glbUrl = getGlbUrl(response.glb);
        setGlbUrl(glbUrl);
        setQrCodeUrl(response.qr_code || null);
        setIsGenerating(false);
        showMessage("Model generated successfully!", "success");
        if (polling) {
          clearInterval(polling);
          setPolling(null);
        }
        
        // Update generations count
        const authToken = localStorage.getItem('authToken');
        const profileResponse = await fetch(`${API.backendBase}/profile`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });

        if(profileResponse.status === 401 || profileResponse.status === 403) {
          localStorage.removeItem("authToken");
          window.location.reload();
          throw new Error("Session expired, please login again");
        }

        const profileData = await profileResponse.json();
        if (profileData.data?.generationLeft !== undefined) {
          window.dispatchEvent(new CustomEvent('updateGenerations', { 
            detail: profileData.data.generationLeft 
          }));
        }
        return true;
      }
      
      // If glb is null, model is still generating
      return false;
    } catch (error) {
      setIsGenerating(false);
      showMessage("Something went wrong!", "error");
      if (polling) {
        clearInterval(polling);
        setPolling(null);
      }
      return false;
    }
  }, [showMessage]);

  // Store handleGeneratedModel in a ref to avoid recreation
  const handleGeneratedModelRef = useRef(handleGeneratedModel);
  useEffect(() => {
    handleGeneratedModelRef.current = handleGeneratedModel;
  }, [handleGeneratedModel]);

  const handleObjUploadComplete = useCallback(async (success: boolean, taskId?: string) => {
    setLoading(false);
    setIsObjUploading(false);
    setShowModelViewer(true);
    
    if (success && taskId) {
      showMessage("OBJ file uploaded successfully!", "success");
      setJobId(taskId);
      if (typeof window !== "undefined") {
        localStorage.setItem("taskId", taskId);
      }
      // Start polling for the model
      if (polling) clearInterval(polling);
      const interval = setInterval(() => {
        handleGeneratedModelRef.current();
      }, 3000);
      setPolling(interval);
    } else {
      showMessage("Failed to upload OBJ file", "error");
    }
  }, [showMessage, polling, handleGeneratedModelRef]);

  const jobIdRef = useRef(jobId);
  jobIdRef.current = jobId;

  const dragDropUploadRef = useRef<DragDropUploadRef>(null);

  useEffect(() => {
    if (typeof imageSrc === "string") {
      // Fetch the image and convert it to a File object
      fetch(imageSrc)
        .then((response) => response.blob())
        .then((blob) => {
          const file = new File([blob], "uploaded-image", { type: blob.type });
          handleFileUpload(file);
        })
        .catch((error) => {
          console.error("Error fetching the image:", error);
        });
    }
  }, [imageSrc]);

  useEffect(() => {
    // Ensure this code runs only on the client side
    if (typeof window !== "undefined") {
      const storedTaskId = localStorage.getItem("taskId");
      setJobId(storedTaskId ?? null);
    }
  }, []);

  useEffect(() => {
    // Check if user is logged out
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      // Clear polling and related data
      if (polling) {
        clearInterval(polling);
        setPolling(null);
      }
      localStorage.removeItem('pollingInterval');
      localStorage.removeItem('taskId');
      setJobId(null);
      setGlbUrl(null);
    }
  }, []); // Empty dependency array means this runs once on mount

  useEffect(() => {
    return () => {
      // Cleanup on component unmount
      if (polling) {
        clearInterval(polling);
        setPolling(null);
      }
      localStorage.removeItem('pollingInterval');
    };
  }, [polling]);

  useEffect(() => {
    // Set up the auth modal callback
    setAuthModalCallback((show) => {
      // This should be your function to show the auth modal
      // You'll need to pass this down from your layout or parent component
      if (show) {
        // Show auth modal
        // This depends on how you're managing the auth modal state
      }
    });

    // Cleanup
    return () => {
      setAuthModalCallback(null);
    };
  }, []);

  const resizeImage = (
    file: File,
    width: number,
    height: number,
    callback: (resizedImage: string) => void
  ) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = document.createElement('img');
      img.width = width;
      img.height = height;
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = width;
        canvas.height = height;
        ctx?.drawImage(img, 0, 0, width, height);
        const resizedImage = canvas.toDataURL("image/jpeg");
        callback(resizedImage);
      };
    };
    reader.readAsDataURL(file);
  };

  const convertWebpToPng = async (file: File): Promise<File> => {
    if (!file.type.includes('webp')) return file;

    return new Promise((resolve) => {
      const img = document.createElement('img');
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const newFile = new File([blob], file.name.replace('.webp', '.png'), {
              type: 'image/png'
            });
            resolve(newFile);
          } else {
            resolve(file); // Fallback to original if conversion fails
          }
        }, 'image/png');
      };
      img.src = URL.createObjectURL(file);
    });
  };

  const handleGenerate = async () => {
    if (!prompt) {
      return showMessage("Please enter a prompt!", "warning");
    }
    
    setLoading(true);
    try {
      const response = await generateModel(prompt);
      if (response.taskId) {
        setJobId(response.taskId);
        localStorage.setItem("taskId", response.taskId);
        showMessage("Model request sent. Generating...", "info");
        
        // Start polling
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModelRef.current();
        }, 3000);
        setPolling(interval);
      }
    } catch (error) {
      // showMessage("Error generating model", "error");
      console.log("Error generating model", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFromImage = async () => {
    if (!image) return showMessage("Please upload an image!", "warning");

    setLoading(true);
    setPrompt("");
    try {
      const response = await generateModelFromImage(image);
      if (response.taskId) {
        setJobId(response.taskId);
        localStorage.setItem("taskId", response.taskId);
        showMessage("Model request sent. Generating...", "info");
        
        // Start polling
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModelRef.current();
        }, 3000);
        setPolling(interval);
      }
    } catch (error) {
      console.log("Error generating model", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTextureFromText = async () => {
    if (!texturePrompt || !jobId)
      return showMessage("Enter text and generate a model first!", "warning");

    setLoading(true);
    try {
      const response = await generateTextureFromText(texturePrompt, jobId);
      console.log("sent generate Texture request with taskId: ", jobId)
      if (response.taskId) {
        setJobId(response.taskId);
        localStorage.setItem("taskId", response.taskId);
        
        // Start polling for model updates
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModelRef.current();
        }, 3000);
        setPolling(interval);
        localStorage.setItem('pollingInterval', interval.toString());
        
        showMessage("Texture request sent. Generating...", "info");
        setTexturePrompt("");
      }
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTextureFromImage = async () => {
    if (!textureImage || !jobId)
      return showMessage("Upload an image and generate a model first!", "warning");

    setLoading(true);
    try {
      const response = await generateTextureFromImage(textureImage, jobId);
      if (response.taskId) {
        setJobId(response.taskId);
        localStorage.setItem("taskId", response.taskId);
        
        // Start polling for model updates
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModelRef.current();
        }, 3000);
        setPolling(interval);
        localStorage.setItem('pollingInterval', interval.toString());
        
        showMessage("Texture request sent. Generating...", "info");
        setTextureImage(null);
      }
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  // const handleStartOverTexture = () => {
  //   setJobId(null);
  //   setGlbUrl(null);
  //   setTexturePrompt("");
  //   setTextureImage(null);
  //   if (typeof window !== "undefined") {
  //     localStorage.removeItem("taskId");
  //   }
  //   if (polling) clearInterval(polling);
  //   showMessage("Restarted the process!", "success");
  //   setActiveSection("generate");
  // };

  const handleKeyDownGenerate = () => {
    setImage(null); // Clear the image file
    setImagePreview(null); // Clear the image preview
    // if (dragDropUploadRef.current) {
    //   dragDropUploadRef.current.reset(); // Reset the DragDropUpload component
    // }
  };

  const handleKeyDownTextureGenerate = () => {
    setTextureImage(null); // Clear the image file
    setTextureImagePreview(null); // Clear the image preview
    // if (dragDropUploadRef.current) {
    //   dragDropUploadRef.current.reset(); // Reset the DragDropUpload component
    // }
  };

  const handleGenerateModel = async () => {
    // Debug log for generate button click
    console.log('Generate button clicked', {
      authToken: !!localStorage.getItem('authToken'),
      image: !!image,
      prompt: !!prompt
    });

    // Check for auth token first
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      antNotification.info({
        message: "Login Required",
        description: "Please login to generate new models",
        duration: 4
      });
      return;
    }

    // // Validate token by making a test request
    // try {
    //   // localStorage.setItem('authToken', 'test_' + authToken);
    //   const testResponse = await fetch(`${API.backendBase}/profile`, {
    //     headers: {
    //       'Authorization': `Bearer ${authToken}`
    //     }
    //   });

    //   if (!testResponse.ok) {
    //     // Token is invalid or expired
    //     localStorage.removeItem('authToken');
    //     antNotification.error({
    //       message: "Session Expired",
    //       description: "Your session has expired. Please login again.",
    //       duration: 4
    //     });
    //     return;
    //   }
    // } catch (error) {
    //   console.error('Token validation error:', error);
    //   localStorage.removeItem('authToken');
    //   antNotification.error({
    //     message: "Connection Error",
    //     description: "Unable to validate your session. Please try logging in again.",
    //     duration: 4
    //   });
    //   return;
    // }

    // Continue with existing auth and credits check
    if (!checkAuth()) return;
    
    try {
      setIsButtonDisabled(true);
      
      const showNoCreditsNotification = (message: string) => {
        antNotification.warning({
          message: "No Generations Left",
          description: message,
          duration: 6,
          btn: (
            <LinkButton type="primary" onClick={() => window.location.href = '/pricing'}>
              Buy Plan
            </LinkButton>
          )
        });
      };

      if (!await checkCredits(showNoCreditsNotification)) {
        setIsButtonDisabled(false);
        return;
      }

      // Clear any existing polling first
      if (polling) {
        clearInterval(polling);
        setPolling(null);
      }

      setLoading(true);
      setIsGenerating(true);
      setGlbUrl(null); // Clear previous model

      let response;
      if (image) {
        response = await generateModelFromImage(image);
      } else if (prompt) {
        response = await generateModel(prompt);
      } else {
        showMessage("Please provide an image or prompt", "error");
        setIsButtonDisabled(false);
        setLoading(false);
        setIsGenerating(false);
        return;
      }

      if (response.taskId) {
        setJobId(response.taskId);
        localStorage.setItem("taskId", response.taskId);
        jobIdRef.current = response.taskId;
        
        // Start new polling
        const interval = setInterval(async () => {
          const success = await handleGeneratedModel();
          if (success) {
            clearInterval(interval);
            setLoading(false);
          }
        }, 5000);
        
        setPolling(interval);
      } else {
        throw new Error('No task ID received');
      }
    } catch (error) {
      console.error('Generation failed:', error);
      showMessage("Failed to generate model", "error");
      setLoading(false);
      setIsGenerating(false);
      setIsButtonDisabled(false); // Re-enable on error
    }
  };

  const handleTextureGenerateModel = async () => {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      antNotification.info({
        message: "Login Required",
        description: "Please login to generate new models",
        duration: 4
      });
      return;
    }
    if (!checkAuth()) return;

    const showNoCreditsNotification = (message: string) => {
      antNotification.warning({
        message: "No Generations Left",
        description: message,
        duration: 6,
        btn: (
          <PrimaryButton type="primary" onClick={() => window.location.href = '/pricing'}>
            Buy Plan
          </PrimaryButton>
        )
      });
    };

    if (!await checkCredits(showNoCreditsNotification)) return;
    
    try {
        setLoading(true);
        setIsGenerating(true);
        
        // Clear any existing polling first
        if (polling) {
            clearInterval(polling);
            setPolling(null);
        }
        
        // Convert image if needed
        if (textureImage) {
            const convertedImage = await convertWebpToPng(textureImage);
            setTextureImage(convertedImage);
        }
        
        let response;
        if (textureImage) {
            response = await generateTextureFromImage(textureImage, jobId || '');
        } else if (texturePrompt) {
            response = await generateTextureFromText(texturePrompt, jobId || '');
        } else {
            throw new Error("No texture image or prompt provided");
        }

        if (response?.taskId) {
            setJobId(response.taskId);
            localStorage.setItem("taskId", response.taskId);
            showMessage("Texture request sent. Generating...", "info");
            
            // Start new polling interval
            const interval = setInterval(() => {
                handleGeneratedModelRef.current();
            }, 3000);
            setPolling(interval);
            showMessage("Texture request sent. Generating...", "info");
        }
    } catch (error) {
        setIsGenerating(false);
        showMessage("Something went wrong!", "error");
    } finally {
        setLoading(false);
        updateGenerationsCount(); // Update the count after generation
    }
  };

  const handleFileUpload = (file: File | null) => {
    if (file) {
      setImage(file);
      setPrompt(''); // Clear prompt when image is uploaded
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      // Reset all states including model viewer
      setIsButtonDisabled(false);
      setIsGenerating(false);
      setGlbUrl(null);  // Clear previous model
      if (polling) {    // Clear any existing polling
        clearInterval(polling);
        setPolling(null);
      }
    } else {
      setImage(null);
      setImagePreview(null);
    }
  };


  const handleTextureFileUpload = (uploadedFile: File) => {
    setTexturePrompt("")
    resizeImage(uploadedFile, 200, 200, (resizedImage) => {
      setTextureImage(uploadedFile); // Set the original file
      setTextureImagePreview(resizedImage); // Set the resized image for preview
      showMessage(`Selected file: ${uploadedFile.name}`, "info");
    });
  };

  // Update the TextureDragDrop component's onDrop to handle the response
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      
      if (file.name.toLowerCase().endsWith('.obj')) {
        try {
          const response: UploadModelResponse = await ObjFileUploader.uploadFile(file, {
            onUploadComplete: handleObjUploadComplete,
            onUploadStart: handleObjUploadStart,
          });

          if (response.taskId) {
            setJobId(response.taskId);
            if (typeof window !== "undefined") {
              localStorage.setItem("taskId", response.taskId);
            }
          }
        } catch (error) {
          console.error('Error uploading OBJ:', error);
          showMessage("Failed to upload OBJ file", "error");
        }
        return;
      }

      // Handle regular texture image uploads
      handleFileUpload(file);
    }
  }, [handleFileUpload, handleObjUploadStart, handleObjUploadComplete, showMessage]);

  const handleDownload = async (format: string) => {
    if (glbUrl && jobId) {
      try {
        const response = await generatedModel(jobId);
        let downloadUrl;
        
        if (format === 'obj' && response.obj_zip) {
          downloadUrl = getObjZipUrl(response.obj_zip);
        } else if (format === 'glb' && response.glb_zip) {
          downloadUrl = getGlbZipUrl(response.glb_zip);
        }
        
        if (downloadUrl) {
          window.open(downloadUrl, '_blank');
        } else {
          showMessage("Download URL not available", "error");
        }
      } catch (error) {
        showMessage("Error downloading the file", "error");
      }
    }
  };

  const handleCameraCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onDrop(Array.from(event.target.files));
    }
  };

  const clearSiteData = () => {
    // Clear specific localStorage items
    localStorage.removeItem('authToken');
    localStorage.removeItem('taskId');
    localStorage.removeItem('pollingInterval');
    
    // Clear sessionStorage
    sessionStorage.clear();
    
    // Clear any cached data
    if ('caches' in window) {
      caches.keys().then(names => {
        for (const name of names) {
          caches.delete(name);
        }
      });
    }
  };

  // Add this useEffect to handle taskId from URL
  useEffect(() => {
    const taskId = searchParams.get('taskid');
    console.log("URL params changed, taskId:", taskId);
    
    if (taskId) {
      // Clear any existing polling first
      if (polling) {
        clearInterval(polling);
        setPolling(null);
      }

      setJobId(taskId);
      setIsGenerating(true);
      console.log("if taskid, taskId:", taskId);

      const fetchModel = async () => {
        try {
          console.log("Attempting to render model:", taskId);
          const response = await renderModel(taskId);
          if (response.glb) {
            setGlbUrl(getGlbUrl(response.glb));
            setIsGenerating(false);
          } else {
            // If model not found, try clearing site data and retry once
            clearSiteData();
            const retryResponse = await renderModel(taskId);
            if (retryResponse.glb) {
              setGlbUrl(getGlbUrl(retryResponse.glb));
              setIsGenerating(false);
            } else {
              showMessage("Model not found. Please try scanning the QR code again.", "error");
              setIsGenerating(false);
            }
          }
        } catch (error) {
          console.error('Error rendering model:', error);
          // Try clearing site data and retry once on error
          try {
            clearSiteData();
            const retryResponse = await renderModel(taskId);
            if (retryResponse.glb) {
              setGlbUrl(getGlbUrl(retryResponse.glb));
              setIsGenerating(false);
            } else {
              showMessage("Failed to render model. Please try scanning the QR code again.", "error");
              setIsGenerating(false);
            }
          } catch (retryError) {
            showMessage("Failed to render model. Please try scanning the QR code again.", "error");
            setIsGenerating(false);
          }
        }
      };

      // Single call to render model
      fetchModel();
    }
  }, [searchParams, showMessage, polling]);

  // Update the prompt change handler
  const handlePromptChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrompt(e.target.value);
    setIsButtonDisabled(false); // Re-enable button when user types new prompt
  };

  // Add debug effect for auth token
  useEffect(() => {
    console.log('Auth Token:', !!localStorage.getItem('authToken'));
  }, []);

  // Add button state debug log before return
  console.log('Button State:', {
    isButtonDisabled,
    hasImage: !!image,
    hasPrompt: !!prompt,
    isGenerating,
    isDisabled: isButtonDisabled || (!image && !prompt) || isGenerating
  });

  return (
    <App>
      <ResponsiveContainer className="mt-5 mb-5">
        <ResponsiveFlexBox $width="100%" $gap="50">
          <FlexBox $width="50%" $height="300px">
            <RelativeContainer>
              <ResponsiveImage
                src="/images/grid-generator.png"
                height={680}
                width={621}
                alt="3D Model will appear here"
                priority
              />
              <CenteredData>
                {glbUrl ? (
                  <RelativeContainer>
                    <ModelViewer src={glbUrl} />
                    {qrCodeUrl && (
                      <QRCodeContainer>
                        <img src={qrCodeUrl} alt="QR Code" />
                      </QRCodeContainer>
                    )}
                    {activeSection === "edit" && (
                      <DeleteButton
                        onClick={() => {
                          setGlbUrl(null);
                          setJobId(null);
                          setTextureImage(null);
                          setTextureImagePreview(null);
                          localStorage.removeItem("taskId");
                          if (polling) {
                            clearInterval(polling);
                            setPolling(null);
                          }
                          showMessage("Model cleared", "info");
                        }}
                      >
                        <DeleteOutlined style={{ fontSize: '16px' }} />
                      </DeleteButton>
                    )}
                  </RelativeContainer>
                ) : jobId && isGenerating ? ( // Only show spinner during active generation
                  <SpinnerContainer>
                    <Spin 
                      indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} 
                      tip="Generating your 3D model..."
                    />
                  </SpinnerContainer>
                ) : (
                  <p className="text-center">3D Model will appear here</p>
                )}
              </CenteredData>
            </RelativeContainer>
          </FlexBox>

          <FlexBox $width="50%" $height="300px">
            <FlexBox $width="400" $direction="column">
              <FlexBox className="mb-3" $align="center" $gap="20">
                <PrimaryButton
                  type="primary"
                  size="small"
                  icon={<Format />}
                  onClick={() => setActiveSection("generate")}
                  disabled={activeSection === "generate"}
                >
                  Generate
                </PrimaryButton>

                <PrimaryButton
                  type="primary"
                  size="small"
                  icon={<Edit />}
                  onClick={() => setActiveSection("edit")}
                  disabled={activeSection === "edit"}
                  // disabled={activeSection === "edit" || !jobId}
                >
                  Edit Texture
                </PrimaryButton>
              </FlexBox>

              {activeSection === "generate" ? (
                <>
                  <DragDropUpload
                    ref={dragDropUploadRef}
                    onFileUpload={handleFileUpload} // Pass the file upload handler
                    image={imagePreview} // Pass the image preview as a prop
                  />

                  <div className="mt-1">
                    <DividerLine variant="solid">or</DividerLine>
                  </div>

                  <FlexBox className="mb-3">
                    <CustomInput
                      placeholder="Prompt"
                      value={prompt}
                      onChange={handlePromptChange}  // Use new handler instead of inline
                      onKeyDown={handleKeyDownGenerate}
                      disabled={loading}
                    />
                  </FlexBox>

                  <HrLine />

                  <FlexBox className="mb-3" $align="center" $gap="20">
                    <PrimaryButton
                      className="mt-3"
                      iconPosition="start"
                      type="primary"
                      icon={<Magic />}
                      onClick={handleGenerateModel}
                      disabled={isButtonDisabled || (!image && !prompt) || isGenerating}
                    >
                      {loading ? image ? "Uploading..." : "Generating..." : "Generate"}
                    </PrimaryButton>
                    <PrimaryButton
                      className="mt-3 ml-2"
                      iconPosition="start"
                      type="primary"
                      icon={<Download />}
                      onClick={() => setIsDownloadOpen(true)}
                      disabled={!glbUrl || !showModelViewer || isDownloadOpen}
                    >
                      Download
                    </PrimaryButton>
                  </FlexBox>
                  <DownloadCard 
                    onDownload={handleDownload}
                    disabled={!glbUrl}
                    isOpen={isDownloadOpen}
                    onClose={() => setIsDownloadOpen(false)}
                  />
                </>
              ) : (
                <>

                  {/* <DragDropUpload
                    ref={dragDropUploadRef}
                    onFileUpload={handleTextureFileUpload} // Pass the file upload handler
                    image={textureImagePreview} 
                    // Pass the image preview as a prop
                  /> */}
                  <TextureDragDrop
                    ref={dragDropUploadRef}
                    onFileUpload={handleTextureFileUpload}
                    preview={textureImagePreview}
                    onObjUploadStart={handleObjUploadStart}
                    onObjUploadComplete={handleObjUploadComplete}
                    showModelViewer={!!glbUrl}
                  />

                  <div className="mt-1">
                    <DividerLine variant="solid">or</DividerLine>
                  </div>

                  <CustomInput
                    placeholder="Texture prompt"
                    value={texturePrompt}
                    onChange={(e) => {
                      setTexturePrompt(e.target.value);
                    }}
                    onKeyDown={handleKeyDownTextureGenerate}
                    disabled={loading}
                  />
                    <FlexBox className="mb-3" $align="center" $gap="20">
                    <PrimaryButton
                      className="mt-3"
                      iconPosition="start"
                      icon={<Magic />}
                      type="primary"
                      onClick={handleTextureGenerateModel}
                      disabled={(!texturePrompt && !textureImage) || loading || isGenerating}
                    >
                      {loading ? (textureImage ? "Uploading" : "Generating...") : "Generate"}
                    </PrimaryButton>
                    <PrimaryButton
                      className="mt-3 ml-2"
                      iconPosition="start"
                      type="primary"
                      icon={<Download />}
                      onClick={() => setIsDownloadOpen(true)}
                      disabled={!glbUrl || !showModelViewer || isDownloadOpen}
                    >
                      Download
                    </PrimaryButton>
                  </FlexBox>
                  <DownloadCard 
                    onDownload={handleDownload}
                    disabled={!glbUrl}
                    isOpen={isDownloadOpen}
                    onClose={() => setIsDownloadOpen(false)}
                  />
                </>
              )}
            </FlexBox>
          </FlexBox>
        </ResponsiveFlexBox>
      </ResponsiveContainer>
    </App>
  );
}
