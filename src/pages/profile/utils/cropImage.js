export const getCroppedImg = (imageSrc, pixelCrop) => {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.crossOrigin = "anonymous";

        image.onload = () => {
            const canvas = document.createElement("canvas");

            canvas.width = pixelCrop.width;
            canvas.height = pixelCrop.height;

            const context = canvas.getContext("2d");

            if (!context) {
                reject(
                    new Error("امکان ایجاد Canvas Context وجود ندارد."),
                );
                return;
            }

            context.drawImage(
                image,
                pixelCrop.x,
                pixelCrop.y,
                pixelCrop.width,
                pixelCrop.height,
                0,
                0,
                pixelCrop.width,
                pixelCrop.height,
            );

            canvas.toBlob(
                (blob) => {
                    if (!blob) {
                        reject(
                            new Error(
                                "امکان تبدیل تصویر به Blob وجود ندارد.",
                            ),
                        );
                        return;
                    }

                    resolve(blob);
                },
                "image/jpeg",
                0.9,
            );
        };

        image.onerror = reject;

        image.src = imageSrc;
    });
};