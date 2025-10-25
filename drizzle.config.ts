import { defineConfig } from "drizzle-kit";
const DB_FILE_PATH = process.env.DB_FILE_NAME || 'sqlite.db';
export default defineConfig({
  dialect: 'sqlite', // 'mysql' | 'sqlite' | 'turso'
  schema: './src/db/schema.ts',
   // 指定遷移檔案的輸出目錄
  out: './drizzle',
  // 資料庫連接憑證。在 Bun/SQLite 中，這就是資料庫檔案的路徑。
  dbCredentials: {
    // 這裡我們使用一個名為 'sqlite.db' 的檔案
    url: DB_FILE_PATH, 
  },
})
