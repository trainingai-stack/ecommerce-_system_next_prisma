'use server';

import { existsSync } from 'fs';
import { writeFile, mkdir, unlink } from 'fs/promises';
import { join } from 'path';

export async function uploadFiles(formData: FormData) {
  try {
    const files = formData.getAll('files') as File[];

    if (!files || files.length === 0) {
      return { error: 'No files provided' };
    }

    if (files.length > 5) {
      return { error: 'Maximum 5 files allowed' };
    }

    const uploadDir = join(process.cwd(), 'public', 'products');

    // Create directory if it doesn't exist
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    const uploadedFilenames: string[] = [];

    for (const file of files) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        return { error: 'Only image files are allowed' };
      }

      // Generate unique filename
      const timestamp = Date.now();
      const randomString = Math.random().toString(36).substring(2, 15);
      const extension = file.name.split('.').pop();
      const filename = `${timestamp}-${randomString}.${extension}`;

      const filePath = join(uploadDir, filename);

      // Convert file to buffer and save
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      await writeFile(filePath, buffer);
      uploadedFilenames.push(filename);
    }

    return {
      success: true,
      message: 'Files uploaded successfully',
      filenames: uploadedFilenames
    };
  } catch (error) {
    console.error('Upload error:', error);
    return { error: 'Upload failed' };
  }
}

export async function deleteFiles(filenames: string[]) {
  try {
    const uploadDir = join(process.cwd(), 'public', 'products');
    const deletedFiles: string[] = [];
    const failedFiles: string[] = [];

    for (const filename of filenames) {
      const filePath = join(uploadDir, filename);

      try {
        if (existsSync(filePath)) {
          await unlink(filePath);
          deletedFiles.push(filename);
        } else {
          failedFiles.push(filename);
        }
      } catch (error) {
        console.error(`Failed to delete file ${filename}:`, error);
        failedFiles.push(filename);
      }
    }

    return {
      success: true,
      deletedFiles,
      failedFiles,
      message: `Deleted ${deletedFiles.length} files${failedFiles.length > 0 ? `, ${failedFiles.length} failed` : ''}`
    };
  } catch (error) {
    console.error('Delete files error:', error);
    return { error: 'Failed to delete files' };
  }
}
