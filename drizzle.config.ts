import "dotenv/config";
import {defineConfig} from "drizzle-kit";

export default defineConfig({
    schema: "./src/drizzle/schema/**.schema.ts",
    out: "./drizzle",    
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DATABASE_URL || "postgresql://postgres:abcdqwerty@localhost:5432/drizzle_test_db",
        // host: "localhost",
        // port: 5432,        
        // user: "postgres",
        // password: "test__pass",
        // database: "postgres"
    }});