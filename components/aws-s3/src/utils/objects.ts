export const buildCopySource = (
  sourceBucket: string,
  sourceKey: string,
  sourceVersionId?: string,
): string => {
  if (!sourceVersionId) {
    return `${sourceBucket}/${sourceKey}`;
  }
  const encodedKey = encodeURIComponent(sourceKey).replace(/%2F/g, "/");
  return `${sourceBucket}/${encodedKey}?versionId=${encodeURIComponent(sourceVersionId)}`;
};
