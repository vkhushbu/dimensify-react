const base = "https://gen.dimensify.ai:78"

export const API = {
  LOGIN: `${base}/api/v1/auth/authenticate`,
  REGISTER: `${base}/api/v1/auth/register`,
  FORGOT_PASSWORD: ``,
  CHANGE_PASSWORD: ``,
  UPDATE_PROFILE: ``,
  GENERATE_MODEL: `${base}/ai/text?prompt=`,
  GENERATE_MODEL_FROM_IMAGE: `${base}/ai/image`
};
