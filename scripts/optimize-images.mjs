import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const ASSETS_DIR = path.join(process.cwd(), 'public', 'assets');

async function processDirectory(directory) {
    try {
        const entries = await fs.readdir(directory, { withFileTypes: true });

        for (const entry of entries) {
            const fullPath = path.join(directory, entry.name);

            if (entry.isDirectory()) {
                await processDirectory(fullPath);
            } else if (entry.isFile()) {
                const ext = path.extname(entry.name).toLowerCase();

                if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
                    const newPath = path.join(directory, `${path.basename(entry.name, ext)}.webp`);

                    await sharp(fullPath)
                        .webp({ quality: 80 })
                        .toFile(newPath);

                    console.log(`[Sharp] Converted ${entry.name} to WebP`);

                    // Eliminar a original para manter a performance/espaço:
                    await fs.unlink(fullPath);
                }
            }
        }
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`Directory ${directory} not found. Skipping.`);
        } else {
            console.error(`Error processing directory ${directory}:`, error);
        }
    }
}

async function run() {
    console.log('Starting image optimization to WebP...');
    await processDirectory(ASSETS_DIR);
    console.log('Image optimization complete.');
}

run();
