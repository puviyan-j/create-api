import fs from 'fs-extra';
import path from 'node:path';
import type { Database, Orm } from '../types/answers.js';

export async function generateEnv(projectPath: string, database: Database, orm: Orm) {
  const envContent = ['PORT=5000', 'NODE_ENV=development'];

  if (database === 'mongodb') {
    envContent.push('DATABASE_URL=mongodb://localhost:27017/test');
  } else if (database === 'postgresql') {
    envContent.push(
      'DATABASE_URL=postgresql://postgres:root@localhost:5432/postgres?schema=public',
    );
  } else if (database === 'mysql') {
    envContent.push('DATABASE_URL=');
  }else{
    envContent.push('DATABASE_URL=');
  }

  await fs.writeFile(path.join(projectPath, '.env'), envContent.join('\n'));
}
