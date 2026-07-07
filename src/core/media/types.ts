export interface MediaItem {
  id: string;
  uri: string;
  type: 'image' | 'video';
  thumbnail?: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface MediaService {
  uploadImage(uri: string, userId: string): Promise<MediaItem>;
  uploadVideo(uri: string, userId: string): Promise<MediaItem>;
  getMediaByUser(userId: string): Promise<MediaItem[]>;
  deleteMedia(mediaId: string): Promise<void>;
}
