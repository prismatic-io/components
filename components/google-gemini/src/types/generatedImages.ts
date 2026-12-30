export interface GeneratedImage {
  image?: {
    imageBytes: string;
    mimeType: string;
  };
  raiFilteredReason?: string;
}

export interface GeneratedImagesResult {
  generatedImages: GeneratedImage[];
}
