export const busTable = `create table if not exists bustTable (
id int auto_increment primary key,
busNumber int,
totalSeats int,
availableSeats int
)`;
