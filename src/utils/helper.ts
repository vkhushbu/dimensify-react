const assetServerBase = "http://98.80.16.200:9001";

export const getGlbUrl = (glbUrl: string) => {
    const url = glbUrl.replace('output/', '');
    return `${assetServerBase}/${url}`;
}

export const getGlbZipUrl = (zipPath: string) => {
    if (!zipPath) return null;
    const url = zipPath.replace('output/', '');
    return `${assetServerBase}/${url}`;
};

export const getObjZipUrl = (zipPath: string) => {
    if (!zipPath) return null;
    const url = zipPath.replace('output/', '');
    return `${assetServerBase}/${url}`;
};