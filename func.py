import re
from sqllineage.runner import LineageRunner


def remove_comments(sql):
    # 移除 /* 多行注释 */
    sql = re.sub(r'/\*.*?\*/', '', sql, flags=re.S)
    # 移除 -- 单行注释
    sql = re.sub(r'--.*?$', '', sql, flags=re.M)
    return sql

def sql_read_file(file_path):
    with open(file_path, "r", encoding="utf-8") as sql_file:
        return remove_comments(sql_file.read())

def build_lineage_map(sql_slices):
    lineage_map = {}

    for sql in sql_slices:
        runner = LineageRunner(sql)

        targets = list(runner.target_tables)     # set → list
        sources = list(runner.source_tables)

        if not targets:
            # 没有目标表，比如 DROP TABLE 这种
            continue

        # 你说每个 slice 只有一个 target，所以直接取第一个
        target = targets[0]

        # 构建 map：target → sources
        lineage_map[target] = sources

    return lineage_map