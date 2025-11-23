/**
 * Comprime una imagen para que su representación en base64 no exceda un límite razonable.
 * La imagen se redimensiona y comprime manteniendo buena calidad visual.
 *
 * @param file - Archivo de imagen a comprimir
 * @param maxLength - Longitud máxima del base64 (por defecto 60000 para TEXT)
 * @returns Promise con el string base64 comprimido
 */
export const compressImageToBase64 = async (file: File, maxLength: number = 60000): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();

      img.onload = () => {
        // Intentar diferentes configuraciones de compresión con mejor calidad
        const compressionLevels = [
          { maxWidth: 800, maxHeight: 800, quality: 0.8 },
          { maxWidth: 600, maxHeight: 600, quality: 0.7 },
          { maxWidth: 400, maxHeight: 400, quality: 0.6 },
          { maxWidth: 300, maxHeight: 300, quality: 0.5 },
          { maxWidth: 200, maxHeight: 200, quality: 0.4 },
          { maxWidth: 150, maxHeight: 150, quality: 0.3 },
        ];

        let compressed: string | null = null;

        for (const config of compressionLevels) {
          // Calcular dimensiones manteniendo aspect ratio
          let width = img.width;
          let height = img.height;

          if (width > config.maxWidth || height > config.maxHeight) {
            const aspectRatio = width / height;

            if (width > height) {
              width = config.maxWidth;
              height = width / aspectRatio;
            } else {
              height = config.maxHeight;
              width = height * aspectRatio;
            }
          }

          // Crear canvas y comprimir
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("No se pudo obtener el contexto del canvas"));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);

          // Convertir a base64 con calidad reducida
          const base64 = canvas.toDataURL("image/jpeg", config.quality);

          // Si cabe en el límite, usarlo
          if (base64.length <= maxLength) {
            compressed = base64;
            break;
          }
        }

        if (compressed) {
          resolve(compressed);
        } else {
          // Si ninguna configuración funciona, usar la más pequeña
          const canvas = document.createElement("canvas");
          canvas.width = 100;
          canvas.height = 100;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, 100, 100);
            const base64 = canvas.toDataURL("image/jpeg", 0.3);
            resolve(base64.substring(0, maxLength));
          } else {
            reject(new Error("No se pudo comprimir la imagen"));
          }
        }
      };

      img.onerror = () => {
        reject(new Error("Error al cargar la imagen"));
      };

      img.src = event.target?.result as string;
    };

    reader.onerror = () => {
      reject(new Error("Error al leer el archivo"));
    };

    reader.readAsDataURL(file);
  });
};
