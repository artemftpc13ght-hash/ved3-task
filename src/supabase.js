import { createClient } from "@supabase/supabase-js";
const projectUrl = "https://pxoyalunxnpajfewdelp.supabase.co";
const secretKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB4b3lhbHVueG5wYWpmZXdkZWxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2NDI2MzcsImV4cCI6MjA3NDIxODYzN30.LdESrwRm3pZ02HuVcORgqbukQkw5V3yNYJ0nYRxp7Yg";
export const supabase = createClient(projectUrl, secretKey);