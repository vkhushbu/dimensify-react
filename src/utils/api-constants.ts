const backendBase = "https://gen-lb.dimensify.ai";
// const backendBase = "http://87.140.18.238:78";

const API_CONSTANTS = {
  backendBase,  // For backend API calls
  // assetServerBase, // For 3D assets
  LOGIN: `${backendBase}/api/v1/auth/authenticate`,
  REGISTER: `${backendBase}/api/v1/auth/register`,
  PROFILE: `${backendBase}/profile`,
  GOOGLE_VERIFY: `${backendBase}/api/v1/auth/google/verify`,
  FORGOT_PASSWORD: ``,
  CHANGE_PASSWORD: ``,
  UPDATE_PROFILE: ``,
  GENERATE_MODEL: `${backendBase}/ai/text?prompt=`,
  GENERATE_MODEL_FROM_IMAGE: `${backendBase}/ai/image`,
  GENERATE_TEXTURE_FROM_TEXT: `${backendBase}/ai/texture/text`,
  GENERATE_TEXTURE_FROM_IMAGE: `${backendBase}/ai/texture/image`,
  GENERATED_MODEL: `${backendBase}/model`,
  QR_CODE_RENDER: `${backendBase}/model/render`,
  UPLOAD_OBJ: `${backendBase}/ai/upload/model`,
} as const;

export const API = API_CONSTANTS;