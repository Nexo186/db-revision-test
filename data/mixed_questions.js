// Part 1: Q1-Q60 Multiple Choice | Part 2: Q61-Q98 True/False | Part 3: Q99 ERD Essay
// Source: Introduction to Database — 99-Question Mixed Format Revision

window.MIXED_QUESTIONS = [
  // Part 1: Multiple Choice Questions (Q1 - Q60)
  {
    id: 1,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "What is the smallest unit of digital data stored by a computer?",
    options: ["Byte", "Bit", "Kilobyte", "Record"],
    answer: 1
  },
  {
    id: 2,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "A single character or symbol (such as the letter M) is typically stored using:",
    options: ["1 bit", "1 byte", "1024 bytes", "1 megabyte"],
    answer: 1
  },
  {
    id: 3,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "How many bytes make up 1 Kilobyte (KB) in binary storage hierarchy?",
    options: ["8 bytes", "100 bytes", "1,000 bytes", "1,024 bytes"],
    answer: 3
  },
  {
    id: 4,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "Which unit equals 1,024 Kilobytes (KB)?",
    options: ["1 Byte", "1 Megabyte (MB)", "1 Gigabyte (GB)", "1 Bit"],
    answer: 1
  },
  {
    id: 5,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "Why is 1 MB equal to 1,024 × 1,024 bytes instead of 1,000 × 1,000 bytes?",
    options: [
      "Computers use binary (base-2) where 2¹⁰ = 1,024",
      "Screens are 1,024 pixels wide",
      "SQL limits rows to 1,024",
      "Alphabet limits"
    ],
    answer: 0
  },
  {
    id: 6,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "Unprocessed raw facts such as isolated numbers or characters are called:",
    options: ["Data", "Knowledge", "Schema", "Queries"],
    answer: 0
  },
  {
    id: 7,
    type: "mcq",
    section: "Data & Storage Basics",
    question: "Processed, organized data that carries meaning for decision-making is known as:",
    options: ["Information", "Bit", "Field", "Pointer"],
    answer: 0
  },
  {
    id: 8,
    type: "mcq",
    section: "Database Fundamentals",
    question: 'In the phrase "Data + Base", what does "Base" refer to?',
    options: [
      "Raw isolated facts",
      "A structured place to store, search, and protect data",
      "A spreadsheet tab",
      "Random numbers"
    ],
    answer: 1
  },
  {
    id: 9,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Which database advantage ensures that only authorized users can read or modify sensitive records?",
    options: ["Concurrency", "Security (Access Control)", "Persistence", "Normalization"],
    answer: 1
  },
  {
    id: 10,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Which database advantage ensures multiple users can edit records at the same time safely?",
    options: ["Concurrency", "Security", "Redundancy", "Fixed length"],
    answer: 0
  },
  {
    id: 11,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Keeping data accurate, valid, and consistent with defined rules describes:",
    options: ["Data Integrity", "Data Duplication", "Sequential Access", "Unbounded Text"],
    answer: 0
  },
  {
    id: 12,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Which advantage guarantees that data remains stored reliably even after a system restart?",
    options: ["Persistence", "Integrity", "Redundancy", "Atomicity"],
    answer: 0
  },
  {
    id: 13,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Why are relational databases better than spreadsheets for growing businesses?",
    options: [
      "They allow duplicate rows freely",
      "They link tables with rules, support multi-user access, and protect data",
      "They need no storage",
      "They remove all keys"
    ],
    answer: 1
  },
  {
    id: 14,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Which software manages access to data, enforces rules, and interacts with physical storage?",
    options: ["DBMS", "Spreadsheet", "Word Processor", "Browser"],
    answer: 0
  },
  {
    id: 15,
    type: "mcq",
    section: "Database Fundamentals",
    question: "Which language is used to communicate with a Relational Database Management System (RDBMS)?",
    options: ["SQL", "CSS", "HTML", "PDF"],
    answer: 0
  },
  {
    id: 16,
    type: "mcq",
    section: "Data Types",
    question: "Which data type is most appropriate for storing whole numbers like the number of items in a warehouse?",
    options: ["INT", "VARCHAR(50)", "DATE", "BOOLEAN"],
    answer: 0
  },
  {
    id: 17,
    type: "mcq",
    section: "Data Types",
    question: "Which numeric data type is best for very large whole numbers without decimals?",
    options: ["BIGINT", "TINYINT", "DATE", "CHAR(1)"],
    answer: 0
  },
  {
    id: 18,
    type: "mcq",
    section: "Data Types",
    question: "Which data type stores exact decimal values such as product prices without rounding errors?",
    options: ["FLOAT", "DECIMAL(p, s)", "TEXT", "BIT"],
    answer: 1
  },
  {
    id: 19,
    type: "mcq",
    section: "Data Types",
    question: "Which text data type allocates a fixed number of characters regardless of how short the string is?",
    options: ["VARCHAR(n)", "NVARCHAR(n)", "CHAR(n)", "CLOB"],
    answer: 2
  },
  {
    id: 20,
    type: "mcq",
    section: "Data Types",
    question: "Which data type is designed for variable-length text strings?",
    options: ["CHAR(n)", "VARCHAR(n)", "INT", "BINARY"],
    answer: 1
  },
  {
    id: 21,
    type: "mcq",
    section: "Data Types",
    question: "Why should you use NVARCHAR(n) instead of VARCHAR(n) for Arabic or multilingual text?",
    options: [
      "It supports Unicode so scripts do not turn into ???",
      "It only stores digits",
      "It ignores spaces",
      "It is required for integers"
    ],
    answer: 0
  },
  {
    id: 22,
    type: "mcq",
    section: "Data Types",
    question: "Which data types are used for very long text such as articles or legal contracts?",
    options: ["BIT / BOOLEAN", "TEXT / CLOB", "TINYINT", "DATE"],
    answer: 1
  },
  {
    id: 23,
    type: "mcq",
    section: "Data Types",
    question: "Which data type stores both a date and time along with its time zone offset?",
    options: ["DATE", "TIME", "TIMESTAMP WITH TIME ZONE", "BIT"],
    answer: 2
  },
  {
    id: 24,
    type: "mcq",
    section: "Data Types",
    question: "Which data type represents a simple True/False or Yes/No flag?",
    options: ["DATETIME", "BOOLEAN / BIT", "DOUBLE", "UUID"],
    answer: 1
  },
  {
    id: 25,
    type: "mcq",
    section: "Data Types",
    question: "Which data type is best suited for storing a customer's profile photo as raw binary data?",
    options: ["BLOB", "TIME", "SMALLINT", "JSON"],
    answer: 0
  },
  {
    id: 26,
    type: "mcq",
    section: "Data Types",
    question: "Which semi-structured data type is commonly used for flexible key-value web payloads?",
    options: ["JSON", "INT", "BOOLEAN", "SMALLINT"],
    answer: 0
  },
  {
    id: 27,
    type: "mcq",
    section: "Data Types",
    question: "Which data type is used to store geographic coordinates or shapes?",
    options: [
      "Spatial (GEOMETRY / GEOGRAPHY)",
      "VARCHAR(10)",
      "DECIMAL(5,2)",
      "TINYINT"
    ],
    answer: 0
  },
  {
    id: 28,
    type: "mcq",
    section: "Data Types",
    question: "What is a UUID / GUID especially useful for in multi-branch systems?",
    options: [
      "Making offline unique IDs without ID clashes when merging",
      "Storing map routes",
      "Storing long articles",
      "Doing exact money math"
    ],
    answer: 0
  },
  {
    id: 29,
    type: "mcq",
    section: "Table Design & Keys",
    question: "In a relational database table, a single column is also referred to as a:",
    options: ["Record", "Row", "Field", "Relationship"],
    answer: 2
  },
  {
    id: 30,
    type: "mcq",
    section: "Table Design & Keys",
    question: "What is the final step in designing a database table after choosing columns and data types?",
    options: [
      "Define data rules (Constraints)",
      "Delete duplicate tables",
      "Print the schema",
      "Remove primary keys"
    ],
    answer: 0
  },
  {
    id: 31,
    type: "mcq",
    section: "Table Design & Keys",
    question: "Which constraint ensures that each row in a table is uniquely identified?",
    options: ["Primary Key (PK)", "Foreign Key (FK)", "Default", "Index"],
    answer: 0
  },
  {
    id: 32,
    type: "mcq",
    section: "Table Design & Keys",
    question: "Why is a person's name or birth date a poor Primary Key?",
    options: [
      "Different people can share the same name or birth date",
      "Names cannot be saved in SQL",
      "Dates cannot be sorted",
      "Primary keys must be negative"
    ],
    answer: 0
  },
  {
    id: 33,
    type: "mcq",
    section: "Table Design & Keys",
    question: "A primary key made of two or more columns combined is called a:",
    options: ["Composite Primary Key", "Foreign Key", "Pointer", "Alias"],
    answer: 0
  },
  {
    id: 34,
    type: "mcq",
    section: "Table Design & Keys",
    question: "Which key is placed in a child table to reference the primary key of a parent table?",
    options: ["Foreign Key (FK)", "Composite Key", "Surrogate Key", "Index Key"],
    answer: 0
  },
  {
    id: 35,
    type: "mcq",
    section: "Table Design & Keys",
    question: "What does the NOT NULL constraint prevent?",
    options: [
      "Duplicate numbers",
      "Leaving important fields blank/empty",
      "Adding new tables",
      "Running SELECT queries"
    ],
    answer: 1
  },
  {
    id: 36,
    type: "mcq",
    section: "Storage & Indexing",
    question: "Which access method allows jumping directly to a record using a lookup structure?",
    options: ["Indexed", "Sequential", "Manual", "Unnormalized"],
    answer: 0
  },
  {
    id: 37,
    type: "mcq",
    section: "Storage & Indexing",
    question: "Why do large databases rely on indexes instead of only sequential scans?",
    options: [
      "Scanning millions of rows from start to finish is too slow",
      "Indexes delete old rows",
      "Sequential scans fail on 10 rows",
      "Indexes replace backups"
    ],
    answer: 0
  },
  {
    id: 38,
    type: "mcq",
    section: "Table Design & Keys",
    question: "Why is a CREATE TABLE script preferred over the Table Designer UI for teams?",
    options: [
      "It is repeatable and easy to track in version control",
      "It hides column names",
      "It skips data types",
      "It only works offline"
    ],
    answer: 0
  },
  {
    id: 39,
    type: "mcq",
    section: "Table Design & Keys",
    question: "What is the difference between a table's schema and its records?",
    options: [
      "Schema = blueprint/structure; Records = actual rows",
      "Schema = rows; Records = blueprint",
      "They are identical",
      "Schema means backups only"
    ],
    answer: 0
  },
  {
    id: 40,
    type: "mcq",
    section: "Normalization",
    question: "What is the main goal of database normalization?",
    options: [
      "Add duplicate columns",
      "Cut duplicate data and prevent add/edit/delete mistakes",
      "Merge all tables into one giant sheet",
      "Remove all Primary Keys"
    ],
    answer: 1
  },
  {
    id: 41,
    type: "mcq",
    section: "Normalization",
    question: "A table where every field contains exactly one single (atomic) value satisfies which normal form?",
    options: ["0NF", "1NF", "2NF", "3NF"],
    answer: 1
  },
  {
    id: 42,
    type: "mcq",
    section: "Normalization",
    question: "A table with comma-separated lists like `Math, Science` inside one cell is in:",
    options: ["0NF (Unnormalized)", "1NF", "2NF", "3NF"],
    answer: 0
  },
  {
    id: 43,
    type: "mcq",
    section: "Normalization",
    question: "Second Normal Form (2NF) specifically removes which type of dependency?",
    options: [
      "Transitive dependency",
      "Partial dependency",
      "Redundant tables",
      "Foreign key links"
    ],
    answer: 1
  },
  {
    id: 44,
    type: "mcq",
    section: "Normalization",
    question: 'Which normal form states: "Depend on the key, not on another non-key attribute"?',
    options: ["1NF", "2NF", "3NF", "0NF"],
    answer: 2
  },
  {
    id: 45,
    type: "mcq",
    section: "Normalization",
    question: "Can a table in 1NF with a single-column primary key fail 2NF?",
    options: [
      "No, because there is no composite key for a partial dependency",
      "Yes, always",
      "Only if it uses INT",
      "Only if it has no dates"
    ],
    answer: 0
  },
  {
    id: 46,
    type: "mcq",
    section: "Normalization",
    question: "When deleting a booking accidentally wipes out the only record of that room, this is called a:",
    options: ["Insertion anomaly", "Update anomaly", "Deletion anomaly", "Syntax error"],
    answer: 2
  },
  {
    id: 47,
    type: "mcq",
    section: "Normalization",
    question: "In `BookSales(OrderID, CustomerName, City, BookISBN, BookTitle, PublisherID, PublisherName, Quantity, UnitPrice)`, which dependency is transitive?",
    options: [
      "BookISBN → PublisherID → PublisherName",
      "OrderID → OrderID",
      "Quantity → Quantity",
      "None"
    ],
    answer: 0
  },
  {
    id: 48,
    type: "mcq",
    section: "Normalization",
    question: "When splitting `BookSales` into 3NF, where does `Quantity` belong?",
    options: [
      "Publishers",
      "Books",
      "OrderDetails(OrderID FK, BookISBN FK, Quantity)",
      "Deleted completely"
    ],
    answer: 2
  },
  {
    id: 49,
    type: "mcq",
    section: "Normalization",
    question: "Why is saving a calculated column like `TotalCost` directly in a table risky?",
    options: [
      "It can become wrong if rate, nights, or discount changes without updating it",
      "SQL cannot multiply numbers",
      "It breaks DATE columns",
      "Users cannot read numbers"
    ],
    answer: 0
  },
  {
    id: 50,
    type: "mcq",
    section: "ERD & Relationships",
    question: "In an Entity-Relationship Diagram (ERD), what shape commonly represents an entity?",
    options: ["Rectangle", "Triangle", "Dashed circle", "Arrowhead only"],
    answer: 0
  },
  {
    id: 51,
    type: "mcq",
    section: "ERD & Relationships",
    question: "In an ERD, what term describes the numerical nature of a relationship (1:1, 1:M, M:N)?",
    options: ["Cardinality", "Attribute", "Entity", "Constraint"],
    answer: 0
  },
  {
    id: 52,
    type: "mcq",
    section: "ERD & Relationships",
    question: "Which real-world example represents a Many-to-Many (M:N) relationship?",
    options: [
      "Person–Passport",
      "Artist–Albums",
      "Users–Songs in playlists",
      "Country–Capital"
    ],
    answer: 2
  },
  {
    id: 53,
    type: "mcq",
    section: "ERD & Relationships",
    question: "How do you resolve a Many-to-Many (M:N) relationship in a relational database?",
    options: [
      "Add a junction (bridge) table with Foreign Keys to both parent tables",
      "Delete one table",
      "Merge both into a spreadsheet",
      "Store lists inside one cell"
    ],
    answer: 0
  },
  {
    id: 54,
    type: "mcq",
    section: "SQL",
    question: "Which SQL command category includes CREATE, ALTER, and DROP?",
    options: ["DDL", "DML", "DQL", "TCL"],
    answer: 0
  },
  {
    id: 55,
    type: "mcq",
    section: "SQL",
    question: "Which SQL command category is used to insert, update, and delete rows inside a table?",
    options: ["DDL", "DML", "DQL", "DCL"],
    answer: 1
  },
  {
    id: 56,
    type: "mcq",
    section: "SQL",
    question: "Which SQL command category manages transactions with COMMIT and ROLLBACK?",
    options: ["DCL", "TCL", "DQL", "DDL"],
    answer: 1
  },
  {
    id: 57,
    type: "mcq",
    section: "SQL",
    question: "Which SQL statement retrieves data from a database table?",
    options: ["CREATE", "SELECT", "GRANT", "COMMIT"],
    answer: 1
  },
  {
    id: 58,
    type: "mcq",
    section: "SQL",
    question: "In SQL, which clause limits the number of returned rows in SQL Server?",
    options: ["TOP (n)", "SUM()", "CONCAT()", "ALTER"],
    answer: 0
  },
  {
    id: 59,
    type: "mcq",
    section: "SQL",
    question: "Which SQL function combines two or more text strings into a single string?",
    options: ["SUM()", "COUNT()", "CONCAT()", "DISTINCT"],
    answer: 2
  },
  {
    id: 60,
    type: "mcq",
    section: "SQL",
    question: "Which aggregate function adds up numeric values across a column?",
    options: ["COUNT()", "SUM()", "DISTINCT", "WHERE"],
    answer: 1
  },

  // Part 2: True / False Questions (Q61 - Q98)
  {
    id: 61,
    type: "tf",
    section: "Data & Storage Basics",
    question: "A bit can hold only one of two values: 0 or 1.",
    answer: true
  },
  {
    id: 62,
    type: "tf",
    section: "Data & Storage Basics",
    question: "A single byte consists of 8 bits.",
    answer: true
  },
  {
    id: 63,
    type: "tf",
    section: "Data & Storage Basics",
    question: "1 Gigabyte (GB) equals 1,024 Megabytes (MB) in binary storage units.",
    answer: true
  },
  {
    id: 64,
    type: "tf",
    section: "Database Fundamentals",
    question: "Relational databases are generally weaker at preventing duplicate data than standalone flat files.",
    answer: false,
    explanation: "Relational databases use keys, constraints, and normalization to prevent duplicates."
  },
  {
    id: 65,
    type: "tf",
    section: "Database Fundamentals",
    question: "Spreadsheets are better than relational databases for managing complex multi-user security rules.",
    answer: false,
    explanation: "Relational databases provide stronger role-based security and concurrency."
  },
  {
    id: 66,
    type: "tf",
    section: "Data Types",
    question: "FLOAT and DOUBLE are approximate floating-point numeric data types.",
    answer: true
  },
  {
    id: 67,
    type: "tf",
    section: "Data Types",
    question: "NVARCHAR(n) is suitable for storing text in multiple languages, including Arabic.",
    answer: true
  },
  {
    id: 68,
    type: "tf",
    section: "Data Types",
    question: "TEXT or CLOB is used for unbounded or very long text strings.",
    answer: true
  },
  {
    id: 69,
    type: "tf",
    section: "Data Types",
    question: "DATE stores both a calendar date and a precise time of day with time zone.",
    answer: false,
    explanation: "DATE stores only the calendar date; TIMESTAMP WITH TIME ZONE stores both date, time, and time zone."
  },
  {
    id: 70,
    type: "tf",
    section: "Data Types",
    question: "UUID / GUID values help generate unique identifiers across systems.",
    answer: true
  },
  {
    id: 71,
    type: "tf",
    section: "Data Types",
    question: "Every table in a relational database should store phone numbers as integers so math can be performed on them.",
    answer: false,
    explanation: "Store phone numbers as text to keep leading zeros, + codes, and dashes."
  },
  {
    id: 72,
    type: "tf",
    section: "Table Design & Keys",
    question: "In table design, constraints are rules defined to keep data accurate and valid.",
    answer: true
  },
  {
    id: 73,
    type: "tf",
    section: "Table Design & Keys",
    question: "A single record represents one complete row of related data in a table.",
    answer: true
  },
  {
    id: 74,
    type: "tf",
    section: "Table Design & Keys",
    question: "A table's columns are also called fields or attributes.",
    answer: true
  },
  {
    id: 75,
    type: "tf",
    section: "Table Design & Keys",
    question: "A Primary Key allows duplicate values inside the same table.",
    answer: false,
    explanation: "A Primary Key must be unique and NOT NULL."
  },
  {
    id: 76,
    type: "tf",
    section: "Storage & Indexing",
    question: "Sequential access reads records one after another from the start of the file.",
    answer: true
  },
  {
    id: 77,
    type: "tf",
    section: "Normalization",
    question: "First Normal Form (1NF) prohibits storing multiple comma-separated values inside one cell.",
    answer: true
  },
  {
    id: 78,
    type: "tf",
    section: "Normalization",
    question: "Third Normal Form (3NF) requires non-key attributes to depend directly on the key, not on another non-key attribute.",
    answer: true
  },
  {
    id: 79,
    type: "tf",
    section: "ERD & Relationships",
    question: "A junction (bridge) table is used to resolve a Many-to-Many (M:N) relationship.",
    answer: true
  },
  {
    id: 80,
    type: "tf",
    section: "ERD & Relationships",
    question: "In a Parent-Child relationship, the Foreign Key is placed in the Child table.",
    answer: true
  },
  {
    id: 81,
    type: "tf",
    section: "ERD & Relationships",
    question: "You should avoid storing calculated fields like Age in an ERD when BirthDate is already stored.",
    answer: true
  },
  {
    id: 82,
    type: "tf",
    section: "ERD & Relationships",
    question: "Consistent naming in ERDs recommends using singular nouns for entity names.",
    answer: true
  },
  {
    id: 83,
    type: "tf",
    section: "ERD & Relationships",
    question: "Fields like Grade or Quantity that describe the link between two entities belong inside the junction table.",
    answer: true
  },
  {
    id: 84,
    type: "tf",
    section: "ERD & Relationships",
    question: 'Client phrases like "multiple items", "repeat visits", or "many treatments" signal that data should be split into separate tables.',
    answer: true
  },
  {
    id: 85,
    type: "tf",
    section: "SQL",
    question: "DROP and ALTER are examples of DDL (Data Definition Language) commands.",
    answer: true
  },
  {
    id: 86,
    type: "tf",
    section: "SQL",
    question: "SELECT belongs to Data Query Language (DQL).",
    answer: true
  },
  {
    id: 87,
    type: "tf",
    section: "SQL",
    question: "UPDATE and DELETE belong to Data Manipulation Language (DML).",
    answer: true
  },
  {
    id: 88,
    type: "tf",
    section: "SQL",
    question: "SELECT * FROM TableName retrieves only the primary key column.",
    answer: false,
    explanation: "SELECT * retrieves all columns from the table."
  },
  {
    id: 89,
    type: "tf",
    section: "SQL",
    question: "SELECT DISTINCT removes duplicate values from the returned query result.",
    answer: true
  },
  {
    id: 90,
    type: "tf",
    section: "SQL",
    question: "COUNT(*) skips rows that contain a NULL value in any column.",
    answer: false,
    explanation: "COUNT(*) counts all rows; COUNT(column_name) skips NULL."
  },
  {
    id: 91,
    type: "tf",
    section: "SQL",
    question: "COUNT(DISTINCT col) counts how many unique non-NULL values appear in that column.",
    answer: true
  },
  {
    id: 92,
    type: "tf",
    section: "SQL",
    question: "DCL stands for Data Control Language and manages user permissions with GRANT and REVOKE.",
    answer: true
  },
  {
    id: 93,
    type: "tf",
    section: "SQL",
    question: "In SQL Server, SELECT TOP (n) * FROM Table deletes the first n rows from the table.",
    answer: false,
    explanation: "It only returns (displays) the first n rows."
  },
  {
    id: 94,
    type: "tf",
    section: "SQL",
    question: "SELECT CONCAT(FirstName, ' ', LastName) AS PatientName FROM Patients; shows each patient's full name with a space between first and last name.",
    answer: true
  },
  {
    id: 95,
    type: "tf",
    section: "SQL",
    question: "SELECT COUNT(DISTINCT DoctorName) AS UniqueDoctors FROM Patients; counts how many different doctors appear in the table.",
    answer: true
  },
  {
    id: 96,
    type: "tf",
    section: "SQL",
    question: "SELECT SUM(VisitFee - Discount) AS TotalPaid FROM Patients; calculates the total amount paid across all rows.",
    answer: true
  },
  {
    id: 97,
    type: "tf",
    section: "SQL",
    question: "In 500 payment rows where 60 have TaxAmount = 0 and 40 are NULL, COUNT(TaxAmount) returns 460.",
    answer: true,
    explanation: "Zero is counted; only NULL is skipped."
  },
  {
    id: 98,
    type: "tf",
    section: "SQL",
    question: "In SQL, BaseFee + ServiceFee - NULL evaluates to BaseFee + ServiceFee automatically.",
    answer: false,
    explanation: "Arithmetic with NULL returns NULL; use COALESCE(Discount, 0) or ISNULL(Discount, 0)."
  },

  // Part 3: ERD Diagram Essay Question (Q99)
  {
    id: 99,
    type: "erd",
    section: "ERD & Relationships",
    question: "How do you read crow's-foot connectors in a 3-table ERD, and how do you spot the middle (child/junction) table?",
    modelAnswer:
      "Read each connector from the table outward to the symbol touching the other table. A single vertical bar ( | ) means one (parent side), while a three-pronged fork ( < or crow's foot) means many (child side). In a 3-table chain—such as PATIENTS — APPOINTMENTS — DOCTORS—the middle table holds the Foreign Keys ([FK]) pointing to both outer parent tables, so the crow's feet point into the middle table from both sides.",
    rules: [
      "One side ( | ) = Parent table holding the Primary Key (PK).",
      "Many side (crow's foot) = Child table holding the Foreign Key (FK).",
      "Middle table (APPOINTMENTS) links both parents and holds both [FK] columns.",
      "Always verify both ends of the line—do not guess from table position alone."
    ]
  }
];
