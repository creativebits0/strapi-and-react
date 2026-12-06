
import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

export default {
  routes: [
    {
      method: 'GET',
      path: '/product-image-check',
      handler: async (ctx: Core.Context) => {
        const uploadPath = path.join(process.cwd(), 'public', 'uploads');

        const files = [
          'images_1_67a2482518.jfif',
          'images_1_6f9facc227.jfif',
          'images_75ddb653ef.jfif',
        ];

        ctx.body = {
          uploadFolderExists: fs.existsSync(uploadPath),
          images: files.map((file) => ({
            filename: file,
            exists: fs.existsSync(path.join(uploadPath, file)),
          })),
        };
      },
      config: {
        auth: false,
      },
    },
  ],
};
