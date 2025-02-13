export const getGlbUrl = (glbUrl: string) => {
    const url = glbUrl.replace('output/', '');
    return `https://3d-asset.dimensify.ai:97/${url}`
}

export const getGlbZipUrl = (zipPath: string) => {
    if (!zipPath) return null;
    const url = zipPath.replace('output/', '');
    return `https://3d-asset.dimensify.ai:97/${url}`;
};

export const getObjZipUrl = (zipPath: string) => {
    if (!zipPath) return null;
    const url = zipPath.replace('output/', '');
    return `https://3d-asset.dimensify.ai:97/${url}`;
};