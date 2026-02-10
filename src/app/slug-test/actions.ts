'use server';

import { generateSlug, generateUniqueSlug } from '@/lib/slug';

export async function generateSlugAction(length?: number) {
    try {
        const slug = generateSlug(length);
        return { success: true, slug };
    } catch (error) {
        return { success: false, error: String(error) };
    }
}

export async function generateUniqueSlugAction(modelName: string, fieldName: string, length?: number) {
    try {
        // Note: We are using 'any' cast here because modelName string is dynamic in this test context.
        // In real usage, you'd use specific type-safe calls.
        // Also, we assume the model exists.
        // @ts-expect-error - dynamic model name for testing purposes
        const slug = await generateUniqueSlug(modelName, fieldName, length);
        return { success: true, slug };
    } catch (error) {
        return { success: false, error: String(error) };
    }
}
