import { NextResponse } from 'next/server';
import { generateSlug, generateUniqueSlug } from '@/lib/slug';

export const dynamic = 'force-dynamic';

export async function GET() {
    const results = [];

    // Test 1: Basic Generation
    const slug1 = generateSlug();
    results.push({ test: 'Basic Generation (default)', result: slug1, length: slug1.length, expectedLength: 10 });

    // Test 2: Custom Length
    const slug2 = generateSlug(16);
    results.push({ test: 'Custom Length (16)', result: slug2, length: slug2.length, expectedLength: 16 });

    // Test 3: Ambiguous Characters
    const ambiguousChars = ['l', '1', 'I', '0', 'O'];
    const hasAmbiguous = ambiguousChars.some(char => slug2.includes(char));
    results.push({ test: 'Ambiguous Characters Check', passed: !hasAmbiguous, ambiguousFound: hasAmbiguous });

    // Test 4: Unique Generation (simulated - might fail if no db connection or no model, but code path check)
    // We can't easily test uniqueness without a real model in DB.
    // But we can check if it runs without error.
    // We'll skip actual DB write here to avoid pollution, just checking if function exists and runs.
    // If we had a 'User' model we could try.

    // Let's force a call that might fail if Prisma is not set up, but we want to see if it imports correctly.
    let uniqueSlugTest = 'Skipped (requires DB setup)';
    try {
        // Assuming 'Company' model exists based on schema.prisma
        // We will try to generate a unique slug for Company.invoiceNumber (just as a test compatible field)
        // Wait, invoiceNumber is String. perfect.
        const uniqueSlug = await generateUniqueSlug('company', 'invoiceNumber', 12);
        uniqueSlugTest = `Success: ${uniqueSlug}`;
    } catch (error) {
        uniqueSlugTest = `Error: ${error}`;
    }
    results.push({ test: 'Unique Slug Generation (Company.invoiceNumber)', result: uniqueSlugTest });

    return NextResponse.json({ results });
}
