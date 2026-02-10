import { customAlphabet } from 'nanoid';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

// 紛らわしい文字（l, 1, I, 0, O）を除外したアルファベット
// 数字と小文字、大文字をミックスして複雑性を確保しつつ、可読性を維持
const ALPHABET = '23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';

// デフォルトの長さ
const DEFAULT_LENGTH = 10;

/**
 * ランダムなスラッグを生成します。
 * @param length 生成するスラッグの長さ（デフォルト: 10）
 * @returns 生成されたスラッグ文字列
 */
export const generateSlug = (length: number = DEFAULT_LENGTH): string => {
    const nanoid = customAlphabet(ALPHABET, length);
    return nanoid();
};

/**
 * データベースで一意性を確認しながらスラッグを生成します。
 * 重複した場合は再帰的に再生成を試みます。
 * 
 * @param modelName Prismaモデル名（例: 'User', 'Post'）
 * @param fieldName 一意性を確認するフィールド名（デフォルト: 'slug'）
 * @param length 生成するスラッグの長さ
 * @returns 一意なスラッグ文字列
 */
export const generateUniqueSlug = async (
    modelName: Uncapitalize<Prisma.ModelName>,
    fieldName: string = 'slug',
    length: number = DEFAULT_LENGTH
): Promise<string> => {
    let slug = generateSlug(length);
    let isUnique = false;
    let attempts = 0;
    const maxAttempts = 10;

    while (!isUnique && attempts < maxAttempts) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const existing = await (prisma as any)[modelName].findUnique({
            where: {
                [fieldName]: slug,
            },
        });

        if (!existing) {
            isUnique = true;
        } else {
            attempts++;
            // 衝突した場合は長さを増やして衝突確率を下げる等の対応も考えられるが、
            // ここでは再生成のみ行う。
            slug = generateSlug(length);
        }
    }

    if (!isUnique) {
        throw new Error(`Failed to generate a unique slug after ${maxAttempts} attempts.`);
    }

    return slug;
};
