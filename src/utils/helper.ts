export const getGlbUrl = (glbUrl: string) => {
    const url = glbUrl.replace('output/', '');
    return `https://3d-asset.dimensify.ai:97/${url}`
}