import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
const __filepath = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filepath);
export class FileServise {
    readfile = async (): Promise<Object[]> => {
        try {
            const filepath = path.join(__dirname, '../../combined.log');
            const filedata = await fs.readFile(filepath, 'utf-8');
            const data_array: string[] = filedata.split("\n").filter(row => row.trim() != "");
            const actual_array = data_array.map(d => {
                return JSON.parse(d);
            });
            return actual_array;
        } catch (e) {
            throw e;
        }


    }
}