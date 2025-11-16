// // src/services/api/upload.service.ts
// import axios, { ApiResponse } from './axios.config';

// export interface UploadResponse {
//   url: string;
//   filename: string;
//   size: number;
//   mimetype: string;
// }

// export interface UploadProgress {
//   loaded: number;
//   total: number;
//   percentage: number;
// }

// class UploadService {
//   private readonly BASE_PATH = '/upload';

//   /**
//    * Upload single image
//    */
//   async uploadImage(
//     file: File,
//     onProgress?: (progress: UploadProgress) => void
//   ) {
//     const formData = new FormData();
//     formData.append('image', file);

//     return axios.post<ApiResponse<UploadResponse>>(
//       `${this.BASE_PATH}/image`,
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//         onUploadProgress: (progressEvent) => {
//           if (onProgress && progressEvent.total) {
//             const percentage = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             onProgress({
//               loaded: progressEvent.loaded,
//               total: progressEvent.total,
//               percentage,
//             });
//           }
//         },
//       }
//     );
//   }

//   /**
//    * Upload multiple images
//    */
//   async uploadImages(
//     files: File[],
//     onProgress?: (progress: UploadProgress) => void
//   ) {
//     const formData = new FormData();
//     files.forEach((file) => {
//       formData.append('images', file);
//     });

//     return axios.post<ApiResponse<UploadResponse[]>>(
//       `${this.BASE_PATH}/images`,
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//         onUploadProgress: (progressEvent) => {
//           if (onProgress && progressEvent.total) {
//             const percentage = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             onProgress({
//               loaded: progressEvent.loaded,
//               total: progressEvent.total,
//               percentage,
//             });
//           }
//         },
//       }
//     );
//   }

//   /**
//    * Upload file
//    */
//   async uploadFile(
//     file: File,
//     onProgress?: (progress: UploadProgress) => void
//   ) {
//     const formData = new FormData();
//     formData.append('file', file);

//     return axios.post<ApiResponse<UploadResponse>>(
//       `${this.BASE_PATH}/file`,
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//         onUploadProgress: (progressEvent) => {
//           if (onProgress && progressEvent.total) {
//             const percentage = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             onProgress({
//               loaded: progressEvent.loaded,
//               total: progressEvent.total,
//               percentage,
//             });
//           }
//         },
//       }
//     );
//   }

//   /**
//    * Delete file
//    */
//   async deleteFile(url: string) {
//     return axios.delete<ApiResponse<void>>(`${this.BASE_PATH}/file`, {
//       data: { url },
//     });
//   }

//   /**
//    * Get upload presigned URL (for S3)
//    */
//   async getPresignedUrl(filename: string, mimetype: string) {
//     return axios.post<
//       ApiResponse<{
//         uploadUrl: string;
//         fileUrl: string;
//         key: string;
//       }>
//     >(`${this.BASE_PATH}/presigned-url`, {
//       filename,
//       mimetype,
//     });
//   }

//   /**
//    * Upload to presigned URL
//    */
//   async uploadToPresignedUrl(
//     presignedUrl: string,
//     file: File,
//     onProgress?: (progress: UploadProgress) => void
//   ) {
//     return axios.put(presignedUrl, file, {
//       headers: {
//         'Content-Type': file.type,
//       },
//       onUploadProgress: (progressEvent) => {
//         if (onProgress && progressEvent.total) {
//           const percentage = Math.round(
//             (progressEvent.loaded * 100) / progressEvent.total
//           );
//           onProgress({
//             loaded: progressEvent.loaded,
//             total: progressEvent.total,
//             percentage,
//           });
//         }
//       },
//     });
//   }

//   /**
//    * Validate file
//    */
//   validateFile(
//     file: File,
//     options?: {
//       maxSize?: number; // in bytes
//       allowedTypes?: string[];
//     }
//   ): { valid: boolean; error?: string } {
//     const maxSize = options?.maxSize || 5 * 1024 * 1024; // 5MB default
//     const allowedTypes = options?.allowedTypes || [
//       'image/jpeg',
//       'image/jpg',
//       'image/png',
//       'image/webp',
//     ];

//     if (file.size > maxSize) {
//       return {
//         valid: false,
//         error: `File quá lớn. Kích thước tối đa: ${maxSize / 1024 / 1024}MB`,
//       };
//     }

//     if (!allowedTypes.includes(file.type)) {
//       return {
//         valid: false,
//         error: `Định dạng file không hợp lệ. Chỉ chấp nhận: ${allowedTypes.join(', ')}`,
//       };
//     }

//     return { valid: true };
//   }

//   /**
//    * Compress image before upload
//    */
//   async compressImage(file: File, maxWidth: number = 1920): Promise<File> {
//     return new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
      
//       reader.onload = (event) => {
//         const img = new Image();
//         img.src = event.target?.result as string;
        
//         img.onload = () => {
//           const canvas = document.createElement('canvas');
//           let width = img.width;
//           let height = img.height;

//           if (width > maxWidth) {
//             height = (height * maxWidth) / width;
//             width = maxWidth;
//           }

//           canvas.width = width;
//           canvas.height = height;

//           const ctx = canvas.getContext('2d');
//           ctx?.drawImage(img, 0, 0, width, height);

//           canvas.toBlob(
//             (blob) => {
//               if (blob) {
//                 const compressedFile = new File([blob], file.name, {
//                   type: file.type,
//                   lastModified: Date.now(),
//                 });
//                 resolve(compressedFile);
//               } else {
//                 reject(new Error('Compression failed'));
//               }
//             },
//             file.type,
//             0.8
//           );
//         };

//         img.onerror = () => {
//           reject(new Error('Image load failed'));
//         };
//       };

//       reader.onerror = () => {
//         reject(new Error('File read failed'));
//       };
//     });
//   }
// }

// export const uploadService = new UploadService();