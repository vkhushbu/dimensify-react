import { API } from './api-constants';

export const getGlbUrl = (glbUrl: string) => {
    const url = glbUrl.replace('output/', '');
    return `${API.assetServerBase}/${url}`;
}

export const getGlbZipUrl = (zipPath: string) => {
    if (!zipPath) return null;
    const url = zipPath.replace('output/', '');
    return `${API.assetServerBase}/${url}`;
};

export const getObjZipUrl = (zipPath: string) => {
    if (!zipPath) return null;
    const url = zipPath.replace('output/', '');
    return `${API.assetServerBase}/${url}`;
};