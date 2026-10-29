import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/dp-600.json', 'utf8'));

for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      for (let i = 0; i < q.options.length; i++) {
        const text = q.options[i];
        if (text.startsWith("Assign the analysts the Viewer role in the engineering workspace")) {
          q.options[i] = "Assign the analysts the Viewer role in the engineering workspace, which exposes all underlying data items";
        } else if (text.startsWith("Assign the analysts the Contributor role in the engineering workspace")) {
          q.options[i] = "Assign the analysts the Contributor role in the engineering workspace, granting full edit access to Lakehouses";
        } else if (text.startsWith("Create a separate capacity and copy the Gold tables")) {
          q.options[i] = "Provision a separate dedicated Fabric capacity and copy the Gold tables using a scheduled copy pipeline";
        } else if (text.startsWith("Disable staging on the Dataflow Gen2 query")) {
          q.options[i] = "Disable staging on the Dataflow Gen2 query and force row-by-row client side evaluation";
        } else if (text.startsWith("Switch the output destination from Lakehouse to a CSV file")) {
          q.options[i] = "Switch the output destination from Lakehouse Delta tables to an uncompressed external CSV file";
        } else if (text.startsWith("Increase the Power BI Gateway buffer size")) {
          q.options[i] = "Increase the Power BI On-Premises Data Gateway mashup memory buffer limit in the config file";
        } else if (text.startsWith("Re-create the table as a CSV file in the Files section")) {
          q.options[i] = "Re-create the Delta table as partitioned flat CSV files directly in the Lakehouse Files section";
        } else if (text.startsWith("Execute VACUUM with a retention period of 0 hours")) {
          q.options[i] = "Execute a VACUUM statement with a zero-hour retention period to delete historical transaction files";
        } else if (text.startsWith("Switch the semantic model from Direct Lake to DirectQuery mode")) {
          q.options[i] = "Convert the Power BI semantic model connection from Direct Lake mode to traditional DirectQuery mode";
        } else if (text.startsWith("The Lakehouse Delta table was optimized using V-Order")) {
          q.options[i] = "The Lakehouse Delta table was optimized using V-Order write-time sorting across historical partitions";
        } else if (text.startsWith("The semantic model was configured with an incremental refresh policy")) {
          q.options[i] = "The semantic model was configured with an incremental refresh policy targeting an Azure SQL Database";
        } else if (text.startsWith("The users have Read permissions instead of Build permissions")) {
          q.options[i] = "The reporting users were granted Read permissions on the semantic model instead of Build permissions";
        } else if (text.startsWith("Create two active relationships between `fact_sales` and `dim_date`")) {
          q.options[i] = "Create two active relationships between `fact_sales` and `dim_date` by configuring bidirectional filtering";
        } else if (text.startsWith("Set the relationship cross-filter direction to Both")) {
          q.options[i] = "Set the relationship cross-filter direction to Both and disable referential integrity checks on keys";
        } else if (text.startsWith("Duplicate the entire `fact_sales` table for shipping analysis")) {
          q.options[i] = "Duplicate the entire multi-gigabyte `fact_sales` table into a separate table strictly for shipping analysis";
        } else if (text.startsWith("The DAX expression is missing the CALCULATE function")) {
          q.options[i] = "The DAX security filter expression is missing the CALCULATE function around the table predicate";
        } else if (text.startsWith("The semantic model must be converted from Direct Lake to Import mode")) {
          q.options[i] = "The semantic model must be converted from Direct Lake mode to Import mode to evaluate user security";
        } else if (text.startsWith("USERPRINCIPALNAME() only works on on-premises Power BI Report Server")) {
          q.options[i] = "The USERPRINCIPALNAME() function is only supported on on-premises Power BI Report Server instances";
        }
      }
    }
  }
}

fs.writeFileSync('seed/courses/dp-600.json', JSON.stringify(c, null, 2), 'utf8');
console.log('Updated seed/courses/dp-600.json with balanced distractors.');
