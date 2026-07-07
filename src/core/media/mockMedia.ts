import { MediaItem, MediaService } from './types';

/**
 * TODO: Will implement media upload during Development Phase.
 * Current Phase: Foundation Build
 * Complexity: MEDIUM
 * Dependencies: Expo ImagePicker, Expo Camera, Backend storage (S3/Firebase)
 */
export const mockMediaService: MediaService = {
  async uploadImage(uri: string, userId: string): Promise<MediaItem> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return {
      id: 'media_' + Date.now(),
      uri,
      type: 'image',
      uploadedAt: new Date(),
      uploadedBy: userId,
    };
  },

  async uploadVideo(uri: string, userId: string): Promise<MediaItem> {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
      id: 'media_' + Date.now(),
      uri,
      type: 'video',
      thumbnail: uri + '_thumb',
      uploadedAt: new Date(),
      uploadedBy: userId,
    };
  },

  async getMediaByUser(userId: string): Promise<MediaItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [];
  },

  async deleteMedia(mediaId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};
