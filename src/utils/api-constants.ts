// const backendBase = "https://gen.dimensify.ai:78";
// const assetServerBase = "https://3d-asset.dimensify.ai:97";
const backendBase = "https://gen-lb.dimensify.ai";
// const assetServerBase = "https://3d-asset1.dimensify.ai";

export const API = {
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
  UPLOAD_OBJ:`${backendBase}/ai/upload/model`,
};