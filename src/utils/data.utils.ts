// src/utils/data.utils.ts
import { readFileSync } from 'fs';
import { join } from 'path';

export function loadTestData(fileName: string): any {
    const filePath = join(__dirname, '../test-data/', fileName);
    try {
        const fileContent = readFileSync(filePath, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        console.error(`Failed to read test data from ${filePath}:`, error);
        throw error;
    }
}