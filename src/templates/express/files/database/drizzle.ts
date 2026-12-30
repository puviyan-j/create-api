import type { Language, Module } from '../../../../types/answers.js';

export function drizzle(language: Language, ext: '.js' | '.ts', module: Module) {
  try {
    const config = `
        ${module === 'commonjs' ? 'require("dotenv").config();' : 'import "dotenv/config"'}
        ${module === 'commonjs' ? 'const { defineConfig } = require("drizzle-kit")' : 'import { defineConfig } from "drizzle-kit"'};
        
        ${module === 'commonjs' ? 'module.exports' : 'export default'} defineConfig({
          schema: "./src/database/schema/index${language === 'typescript' ? '.ts' : '.js'}",
          out: "./drizzle",
          dialect:"postgresql",
          dbCredentials:{
            url:process.env.DATABASE
          }
        });`;

    const schema = ``;

    const modules = `import { Pool } from "pg";\nimport {drizzle} from "drizzle-orm/node-postgres";\nimport * as schema from "../database/schema/index.js"\nconst pool =new Pool({ connectionString: process.env.DATABASE });\nexport const db = drizzle(pool,{schema})`;
    const common = `const { Pool } = require("pg");\nconst {drizzle}= require("drizzle-orm/node-postgres");\nconst schema = require("../database/schema/index.js");\nconst pool = new Pool({ connectionString: process.env.DATABASE });\nexports.db = drizzle(pool,{schema})`;

    const client = module === 'commonjs' ? common : modules;

    const files = [
      { name: `src/database/schema/index${ext}`, content: schema },
      { name: `src/config/db${ext}`, content: client },
      { name: `drizzle.config${ext}`, content: config },
    ];

    return files;
  } catch (error) {
    throw error;
  }
}
