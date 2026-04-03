// Bunny CDN клиент
const BUNNY_API_KEY = process.env.BUNNY_API_KEY!;
const BUNNY_STORAGE_ZONE = process.env.BUNNY_STORAGE_ZONE!;
const BUNNY_CDN_URL = process.env.BUNNY_CDN_URL!;

export interface BunnyUploadResponse {
  id: string;
  path: string;
  url: string;
}

export class BunnyCDN {
  private apiKey: string;
  private storageZone: string;
  private cdnUrl: string;

  constructor() {
    this.apiKey = BUNNY_API_KEY;
    this.storageZone = BUNNY_STORAGE_ZONE;
    this.cdnUrl = BUNNY_CDN_URL;
  }

  async uploadFile(file: File, path: string): Promise<BunnyUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${file.name.split('.').pop()}`;
    const fullPath = `${path}/${fileName}`;

    try {
      const response = await fetch(
        `https://storage.bunnycdn.com/${this.storageZone}/${fullPath}`,
        {
          method: 'PUT',
          headers: {
            'AccessKey': this.apiKey,
            'Content-Type': file.type,
          },
          body: file,
        }
      );

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      return {
        id: fileName,
        path: fullPath,
        url: `${this.cdnUrl}/${fullPath}`,
      };
    } catch (error) {
      console.error('Bunny CDN upload error:', error);
      throw error;
    }
  }

  async deleteFile(path: string): Promise<void> {
    try {
      const response = await fetch(
        `https://storage.bunnycdn.com/${this.storageZone}/${path}`,
        {
          method: 'DELETE',
          headers: {
            'AccessKey': this.apiKey,
          },
        }
      );

      if (!response.ok && response.status !== 404) {
        throw new Error(`Delete failed: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Bunny CDN delete error:', error);
      throw error;
    }
  }

  getPublicUrl(path: string): string {
    return `${this.cdnUrl}/${path}`;
  }
}

export const bunnyCDN = new BunnyCDN();
