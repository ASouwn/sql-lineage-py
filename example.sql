drop table if exists table_a;
create table table_a as 
select id, name from table_a_mid;

drop table if exists table_b_mid;
create table table_b_mid as
select id, amount from table_c_mid;

delete from table_b where date = current_date;
insert into table_b
select id, amount, current_date from table_b_mid;