import fs from 'node:fs';
import path from 'node:path';
import type HyperExpress from 'hyper-express';
import type { Request, Response } from 'hyper-express';
import swaggerUiDist from 'swagger-ui-dist';
import { generateOpenApiDocument } from '@/common/openapi/registry';
import { sendError } from '@/common/utils/api-response';
import { env } from '@/config/env';

const swaggerDistPath = swaggerUiDist.getAbsoluteFSPath();

function buildSwaggerHtml(specUrl: string, basePath: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>API Documentation — HyperExpress</title>
  <link rel="stylesheet" href="${basePath}/swagger-ui.css" />
  <link rel="icon" type="image/png" href="${basePath}/favicon-32x32.png" sizes="32x32" />
  <style>
    html { box-sizing: border-box; overflow-y: scroll; }
    *, *:before, *:after { box-sizing: inherit; }
    body { margin: 0; background: #fafafa; }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="${basePath}/swagger-ui-bundle.js" charset="UTF-8"></script>
  <script src="${basePath}/swagger-ui-standalone-preset.js" charset="UTF-8"></script>
  <script>
    window.onload = function () {
      window.ui = SwaggerUIBundle({
        url: "${specUrl}",
        dom_id: "#swagger-ui",
        deepLinking: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        plugins: [
          SwaggerUIBundle.plugins.DownloadUrl
        ],
        layout: "StandaloneLayout",
        persistAuthorization: true
      });
    };
  </script>
</body>
</html>`;
}

export function registerSwaggerRoutes(app: HyperExpress.Server): void {
  const swaggerPath = env.SWAGGER_PATH.replace(/\/+$/, '');
  const specPath = `${swaggerPath}-json`;

  app.get(specPath, (_req: Request, res: Response) => {
    const document = generateOpenApiDocument();
    res.json(document);
  });

  app.get(swaggerPath, (_req: Request, res: Response) => {
    res.type('html').send(buildSwaggerHtml(specPath, swaggerPath));
  });

  app.get(`${swaggerPath}/:asset`, (req: Request, res: Response) => {
    const assetName = path.basename(req.path_parameters.asset ?? '');
    if (!assetName) {
      sendError(res, 'Asset not found', 404);
      return;
    }

    const filePath = path.join(swaggerDistPath, assetName);
    if (!filePath.startsWith(swaggerDistPath) || !fs.existsSync(filePath)) {
      sendError(res, 'Asset not found', 404);
      return;
    }

    const stat = fs.statSync(filePath);
    if (!stat.isFile()) {
      sendError(res, 'Asset not found', 404);
      return;
    }

    res.sendFile(filePath);
  });
}
