CREATE test_db;
USE test_db;
CREATE TABLE users(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(50),
email VARCHAR(50),
password VARCHAR(50)
);
SELECT * FROM users;

CREATE TABLE Ledger (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    current_state VARCHAR(255) NOT NULL,
    publish_date VARCHAR(255) NOT NULL,
    pause_date VARCHAR(255) NOT NULL,
    resume_date VARCHAR(255) NOT NULL,
    delete_date VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

SELECT * FROM Ledger;