

export const paymentTable = `create table if not exists paymentTable (
id int auto_increment primary key,
amountPaid decimal,
paymentStatus boolean
)`;
