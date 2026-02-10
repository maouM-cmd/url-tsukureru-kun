# URL作れる君 (URL Tsukureru-kun)

安全で読みやすい、ユニークなURLスラッグを生成する君です。

## 特徴
- **一意性**: データベースと照合して重複しないIDを生成
- **安全性**: `nanoid` を使用した予測困難なランダム文字列
- **可読性**: 紛らわしい文字（l, 1, I, 0, O）を除外
- **拡張性**: Next.js Server Actionsにより簡単に統合可能

## デモサイト
[URL作れる君 デモページ](http://localhost:3000/slug-test)
*(現在はローカル環境でのみ動作します)*

## 使い方

```typescript
import { generateUniqueSlug } from '@/lib/slug';

// データベースで一意なスラッグを生成
const slug = await generateUniqueSlug('company', 'slug');
```

## 開発環境
- Next.js 15
- Prisma (SQLite)
- TypeScript
- Tailwind CSS
