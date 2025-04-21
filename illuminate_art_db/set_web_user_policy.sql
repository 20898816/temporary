ALTER TABLE :table_name ENABLE ROW LEVEL SECURITY;
CREATE POLICY :policy_name
   ON :table_name
   FOR SELECT
   USING (current_user = :str_user AND hidden = FALSE);