from func import build_lineage_map, sql_read_file

all_sql = sql_read_file("example.sql")
sql_slices = [s.strip() for s in all_sql.split(";") if s.strip()]
lineage_map = build_lineage_map(sql_slices)
for target, sources in lineage_map.items():
    print(f"{target} <- {sources}")