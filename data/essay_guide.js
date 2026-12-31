// Source: Introduction to Database — 94-Question Revision Guide (Simple Essay Q&A Study Guide | Questions 1 – 99)

window.ESSAY_GUIDE = [
  {
    id: 1,
    section: "Data & Storage Basics",
    question: "What is the difference between a bit and a byte, and why do they matter?",
    answer: "A bit is the smallest unit of data and can only be 0 or 1. A byte has 8 bits and usually stores one letter or symbol. Picking the right data type helps save storage space."
  },
  {
    id: 2,
    section: "Data & Storage Basics",
    question: "How do storage units grow from bytes to gigabytes?",
    answer: "In binary units, each step multiplies by 1,024: 1 KB = 1,024 bytes, 1 MB = 1,024 KB, and 1 GB = 1,024 MB."
  },
  {
    id: 3,
    section: "Data & Storage Basics",
    question: "Why is 1 MB equal to 1,024 × 1,024 bytes instead of 1,000 × 1,000 bytes?",
    answer: "Computers work in binary (base-2), not decimal (base-10). The power of 2 closest to 1,000 is 2¹⁰ = 1,024."
  },
  {
    id: 4,
    section: "Data & Storage Basics",
    question: "What is the difference between Data, Information, and Knowledge?",
    answer: "Data is raw facts (like a list of numbers). Information is organized data with meaning (like a monthly sales report). Knowledge is using that information to make a smart choice (like ordering more coats for winter)."
  },
  {
    id: 5,
    section: "Database Fundamentals",
    question: 'What does the phrase "Data + Base" mean for a database?',
    answer: "A database is a structured place (Base) to store related facts (Data) so they are easy to search, protect, and keep safe."
  },
  {
    id: 6,
    section: "Database Fundamentals",
    question: "What are the four main benefits of a database over spreadsheets, with one example each?",
    answer: "Data Integrity: Keeps data valid (e.g., blocking negative ages). Security: Controls who can view or edit (e.g., interns cannot delete salaries). Concurrency: Lets many users work at once safely (e.g., two agents booking seats). Persistence: Keeps data after restarts (e.g., orders stay saved after reboot)."
  },
  {
    id: 7,
    section: "Database Fundamentals",
    question: "Why are databases better than spreadsheets for growing businesses?",
    answer: "Spreadsheets easily get duplicate rows, wrong edits, and weak access control. Databases link tables with rules, support many users at once, and protect data."
  },
  {
    id: 8,
    section: "Database Fundamentals",
    question: "What is the difference between Storage, a DBMS, and SQL?",
    answer: "Storage holds the files. The DBMS is the software that manages and protects the data. SQL is the language used to talk to a relational DBMS."
  },
  {
    id: 9,
    section: "Database Fundamentals",
    question: "What problems happen when sales staff type orders into one shared file by hand?",
    answer: "They risk conflicting totals (fixed by Concurrency) and unauthorized changes (fixed by Security), plus lost rows and math mistakes."
  },
  {
    id: 10,
    section: "Database Fundamentals",
    question: "How does concurrency work in a bank?",
    answer: "If two tellers update accounts at the same time, the database manages both actions so neither one ruins the other's work."
  },
  {
    id: 11,
    section: "Database Fundamentals",
    question: "How does persistence keep data safe after a power cut?",
    answer: "Saved changes are written to durable storage and recovery logs, so completed records are still there when power returns."
  },
  {
    id: 12,
    section: "Database Fundamentals",
    question: "What does an RDBMS do?",
    answer: "A Relational DBMS stores data in linked tables, checks keys and rules, controls user access, and runs SQL queries."
  },
  {
    id: 13,
    section: "Data Types",
    question: "What are the three main groups of number data types?",
    answer: "Integers (whole numbers: TINYINT, SMALLINT, INT, BIGINT), Fixed-point decimals (exact math: DECIMAL(p, s), NUMERIC(p, s)), and Floating-point (approximate decimals: FLOAT, REAL, DOUBLE)."
  },
  {
    id: 14,
    section: "Data Types",
    question: "Why is DECIMAL(p, s) better than FLOAT for money?",
    answer: "DECIMAL(p, s) keeps exact base-10 digits. FLOAT uses approximations, which can cause tiny rounding errors in money totals."
  },
  {
    id: 15,
    section: "Data Types",
    question: "When should you pick BIGINT instead of INT?",
    answer: "Use INT for normal counts and IDs. Use BIGINT when numbers can grow huge, like billions of transactions."
  },
  {
    id: 16,
    section: "Data Types",
    question: "What is the difference between CHAR(n) and VARCHAR(n)?",
    answer: "CHAR(n) always saves n spaces (good for fixed codes). VARCHAR(n) only uses the space needed up to n (good for names and cities)."
  },
  {
    id: 17,
    section: "Data Types",
    question: "Why use NVARCHAR(n) instead of VARCHAR(n) for Arabic or other languages?",
    answer: "NVARCHAR(n) supports Unicode, so Arabic, English, and other scripts save properly instead of turning into ???."
  },
  {
    id: 18,
    section: "Data Types",
    question: "When do you use TEXT or CLOB?",
    answer: "Use them for very long text, such as articles, contracts, or long reviews."
  },
  {
    id: 19,
    section: "Data Types",
    question: "What is the difference between DATE, TIME, DATETIME, and TIMESTAMP WITH TIME ZONE?",
    answer: "DATE is just the calendar day. TIME is just the clock time. DATETIME has both without time zone info. TIMESTAMP WITH TIME ZONE keeps the exact moment across time zones."
  },
  {
    id: 20,
    section: "Data Types",
    question: "Which data type fits a Yes/No or True/False field?",
    answer: "BOOLEAN or BIT (in SQL Server), such as whether a user is active or an order shipped."
  },
  {
    id: 21,
    section: "Data Types",
    question: "What are BINARY, VARBINARY, and BLOB used for?",
    answer: "They store raw file bytes—like photos, X-rays, PDFs, or audio. BLOB means Binary Large Object."
  },
  {
    id: 22,
    section: "Data Types",
    question: "Why should phone numbers be text instead of numbers?",
    answer: "You do not do math on phone numbers, and text keeps leading zeros, + codes, spaces, and dashes."
  },
  {
    id: 23,
    section: "Data Types",
    question: "When should you use JSON or XML?",
    answer: "When each record can have different fields—like laptop specs vs. shirt sizes, or different lab test results."
  },
  {
    id: 24,
    section: "Data Types",
    question: "What is a UUID / GUID, and why is it useful for branches?",
    answer: "It is a unique ID generated without a central counter. Offline branches can create records and merge them without ID clashes."
  },
  {
    id: 25,
    section: "Data Types",
    question: "What are spatial data types (GEOMETRY, GEOGRAPHY) for?",
    answer: "They store map points, routes, and areas for GPS, delivery apps, and location searches."
  },
  {
    id: 26,
    section: "Data Types",
    question: "For a gym tracking FullName (Arabic/English), MonthlyFee, IsActive, and BirthDate, which types fit best?",
    answer: "FullName: NVARCHAR(100); MonthlyFee: DECIMAL(10, 2); IsActive: BIT / BOOLEAN; BirthDate: DATE."
  },
  {
    id: 27,
    section: "Table Design & Keys",
    question: "What are a Table, a Record, and a Field?",
    answer: "A Table holds organized data in rows and columns. A Record is one row. A Field is one column (one property)."
  },
  {
    id: 28,
    section: "Table Design & Keys",
    question: "What are the 4 steps to design a table?",
    answer: "1) Decide what to store. 2) Pick the columns. 3) Pick the data types. 4) Set the rules (Constraints)."
  },
  {
    id: 29,
    section: "Table Design & Keys",
    question: "What are the main rules for choosing a Primary Key?",
    answer: "It must be unique (no duplicates), not null (never empty), and stable (rarely changes). An ID number is better than a name."
  },
  {
    id: 30,
    section: "Table Design & Keys",
    question: "Why is a name or birth date a bad Primary Key?",
    answer: "Different people can have the same name or birth date, which breaks uniqueness."
  },
  {
    id: 31,
    section: "Table Design & Keys",
    question: "What is a Composite Primary Key, and when do you use it?",
    answer: "It uses two or more columns together to make each row unique—like (OrderID, BookISBN) or (StudentID, CourseCode, Term) for retakes."
  },
  {
    id: 32,
    section: "Table Design & Keys",
    question: "What is a Foreign Key, and where does it go?",
    answer: "A Foreign Key links a Child table to the Primary Key of a Parent table so related rows stay connected."
  },
  {
    id: 33,
    section: "Table Design & Keys",
    question: "What are Constraints, and why use NOT NULL?",
    answer: "Constraints are rules the database checks automatically. NOT NULL stops important fields like IDs or names from being left blank."
  },
  {
    id: 34,
    section: "Table Design & Keys",
    question: "Briefly define Object, Attribute, Primary Key, and Pointer.",
    answer: "Object: a thing you track. Attribute: a detail about it. Primary Key: its unique ID. Pointer: a reference to a record's location or link."
  },
  {
    id: 35,
    section: "Storage & Indexing",
    question: "What is the difference between Sequential, Direct, and Indexed access?",
    answer: "Sequential checks rows one by one from the start. Direct goes straight to a known address. Indexed uses a key lookup list to jump to the row fast."
  },
  {
    id: 36,
    section: "Storage & Indexing",
    question: "Why do big databases need indexes instead of only sequential scans?",
    answer: "Scanning millions of rows from start to finish is too slow. Indexes find matching records much faster."
  },
  {
    id: 37,
    section: "Table Design & Keys",
    question: "Before creating a table in SSMS, what do you check in Object Explorer?",
    answer: "Open Databases, pick your project database (not master), and open its Tables folder."
  },
  {
    id: 38,
    section: "Table Design & Keys",
    question: "Table Designer UI vs. CREATE TABLE script: which is better?",
    answer: "The UI is easy to view at first, but a CREATE TABLE script is repeatable, easy to track in version control, and better for teams."
  },
  {
    id: 39,
    section: "Table Design & Keys",
    question: "Why pick the right data type before adding lots of data?",
    answer: "Bad types can cut off text, round money, waste space, slow queries, and be hard to fix later."
  },
  {
    id: 40,
    section: "Table Design & Keys",
    question: "What is the difference between a schema and records?",
    answer: "The schema is the table blueprint (columns, types, keys, rules). Records are the actual rows inside it."
  },
  {
    id: 41,
    section: "Normalization",
    question: "What is database normalization for?",
    answer: "It organizes tables to cut duplicate data and prevent mistakes when adding, editing, or deleting rows."
  },
  {
    id: 42,
    section: "Normalization",
    question: "Give the short rules for 1NF, 2NF, and 3NF.",
    answer: "1NF: One value per cell. 2NF: Depend on the whole key. 3NF: Depend on the key, not on another non-key column."
  },
  {
    id: 43,
    section: "Normalization",
    question: "What is an unnormalized (0NF) table?",
    answer: "A table with repeating groups or lists inside one cell (like Math, Science in a single box)."
  },
  {
    id: 44,
    section: "Normalization",
    question: "Why can 1NF lead to a composite key?",
    answer: "Splitting a list into separate rows repeats the old ID, so you combine it with the item ID to keep each row unique."
  },
  {
    id: 45,
    section: "Normalization",
    question: "What is a partial dependency, and which normal form fixes it?",
    answer: "When a column depends on only part of a composite key (e.g., TicketID → PassengerName in (TicketID, SeatNumber)). 2NF fixes it."
  },
  {
    id: 46,
    section: "Normalization",
    question: "What is a transitive dependency, and which normal form fixes it?",
    answer: "When a non-key column depends on another non-key column (e.g., MemberID → BranchID → BranchAddress). 3NF fixes it."
  },
  {
    id: 47,
    section: "Normalization",
    question: "Can a table with a single-column primary key fail 2NF?",
    answer: "No, because there is no composite key to have a partial dependency. It can still fail 3NF."
  },
  {
    id: 48,
    section: "Normalization",
    question: "Explain insertion, update, and deletion anomalies in simple words.",
    answer: "Insertion: Can't add a room until someone books it. Update: Changing a price means editing many rows. Deletion: Deleting a booking wipes out the only record of that room."
  },
  {
    id: 49,
    section: "Normalization",
    question: "Bookstore example: In BookSales(OrderID, CustomerName, City, BookISBN, BookTitle, PublisherID, PublisherName, Quantity, UnitPrice), find the PK and dependencies.",
    answer: "PK: (OrderID, BookISBN). It is in 1NF. Partial: OrderID → CustomerName, City and BookISBN → BookTitle, PublisherID, PublisherName, UnitPrice. Transitive: BookISBN → PublisherID → PublisherName."
  },
  {
    id: 50,
    section: "Normalization",
    question: "Bookstore example: Split BookSales into 3NF tables.",
    answer: "Orders(OrderID PK, CustomerName, City); Publishers(PublisherID PK, PublisherName); Books(BookISBN PK, BookTitle, PublisherID FK, UnitPrice); OrderDetails(OrderID FK, BookISBN FK, Quantity)."
  },
  {
    id: 51,
    section: "Normalization",
    question: "Bakery example: Normalize Orders(OrderID, CustomerName, CustomerPhone, ItemID, ItemName, CategoryID, CategoryName, Quantity, UnitPrice) to 3NF.",
    answer: "PK: (OrderID, ItemID). CategoryID → CategoryName breaks 3NF. Split into Orders, Categories, Items(CategoryID FK), and OrderDetails(OrderID FK, ItemID FK, Quantity)."
  },
  {
    id: 52,
    section: "Normalization",
    question: "Courier example: Why isn't ShipmentID enough as the PK in DispatchLog(ShipmentID, ItemSKU, WarehouseID, WarehouseCity, DriverID, DriverPhone, RouteCode, QtyShipped, ItemWeightKg)?",
    answer: "One shipment can hold many items, so ShipmentID repeats. Use (ShipmentID, ItemSKU). Repeating driver and warehouse info causes update and deletion problems."
  },
  {
    id: 53,
    section: "Normalization",
    question: "Courier example: List the dependencies and 3NF tables for DispatchLog.",
    answer: "Partial: ShipmentID → WarehouseID, WarehouseCity, DriverID, DriverPhone, RouteCode; ItemSKU → ItemWeightKg. Transitive: WarehouseID → WarehouseCity; DriverID → DriverPhone. Tables: Warehouse, Driver, Item, Shipment, ShipmentItem."
  },
  {
    id: 54,
    section: "Normalization",
    question: "Hotel example: Normalize Booking(BookingID, GuestName, RoomID, RoomType, FloorNumber, RatePerNight, CheckIn, CheckOut, Discount) to 3NF.",
    answer: "RoomType(RoomTypeID PK, RoomTypeName, RatePerNight); Room(RoomID PK, FloorNumber, RoomTypeID FK); Guest(GuestID PK, GuestName); Booking(BookingID PK, GuestID FK, RoomID FK, CheckIn, CheckOut, Discount)."
  },
  {
    id: 55,
    section: "Normalization",
    question: "Why is saving TotalCost as a table column risky?",
    answer: "If the rate, nights, or discount changes and TotalCost isn't updated, the saved total becomes wrong. Calculate it in SQL instead."
  },
  {
    id: 56,
    section: "Normalization",
    question: "Why keep a composite key minimal?",
    answer: "Only include columns needed for uniqueness. Extra columns slow indexes and can hide dependency issues."
  },
  {
    id: 57,
    section: "ERD & Relationships",
    question: "What is an ERD, and why draw it first?",
    answer: "It's a visual map of tables, fields, keys, and links. Drawing it first catches design mistakes before writing SQL."
  },
  {
    id: 58,
    section: "ERD & Relationships",
    question: "Define Entity, Attribute, Relationship, and Cardinality.",
    answer: "Entity: object/concept. Attribute: property. Relationship: how they connect. Cardinality: count ratio (1:1, 1:M, M:N)."
  },
  {
    id: 59,
    section: "ERD & Relationships",
    question: "Give one example of 1:1, 1:M, and M:N.",
    answer: "1:1: Person–Passport. 1:M: Artist–Albums. M:N: Users–Songs in playlists."
  },
  {
    id: 60,
    section: "ERD & Relationships",
    question: "How do you fix a Many-to-Many (M:N) relationship?",
    answer: "Add a junction (bridge) table with Foreign Keys to both tables, turning M:N into two 1:M links."
  },
  {
    id: 61,
    section: "ERD & Relationships",
    question: "Music app example: How do Artists, Albums, Songs, and User Playlists connect?",
    answer: "Artist (1:M) → Album (1:M) → Song. For playlists (M:N), add User and PlaylistEntry(UserID FK, SongID FK)."
  },
  {
    id: 62,
    section: "ERD & Relationships",
    question: "Gym example: What are the entities and junction table?",
    answer: "Entities: Member, FitnessClass, Trainer. Junction table for M:N enrollment: Enrollment(MemberID FK, ClassID FK)."
  },
  {
    id: 63,
    section: "ERD & Relationships",
    question: "How do ERD lines become SQL tables?",
    answer: "They become Foreign Keys in the child table pointing to the parent table's Primary Key."
  },
  {
    id: 64,
    section: "ERD & Relationships",
    question: "Why name ERD entities in singular form?",
    answer: "Singular names (like Employee) stay consistent and read naturally for one record at a time."
  },
  {
    id: 65,
    section: "ERD & Relationships",
    question: "Why not save Age next to BirthDate?",
    answer: "Age goes out of date every year. Keep BirthDate and compute age when needed."
  },
  {
    id: 66,
    section: "ERD & Relationships",
    question: "List 5 key ERD design tips.",
    answer: "1) Check cardinalities and use junction tables for M:N. 2) Pick strong PKs early. 3) Point FKs the right way. 4) Avoid duplicates and calculated columns. 5) Use consistent singular names."
  },
  {
    id: 67,
    section: "ERD & Relationships",
    question: "Where do fields like Grade or Quantity go?",
    answer: "In the junction table, because they describe the link between two entities."
  },
  {
    id: 68,
    section: "ERD & Relationships",
    question: "Parent table vs. Child table?",
    answer: 'Parent holds the PK ("1" side). Child holds the FK ("Many" side).'
  },
  {
    id: 69,
    section: "ERD & Relationships",
    question: "How do you start from a messy client story?",
    answer: "Break it into main work areas first—like orders, stock, billing, and staff."
  },
  {
    id: 70,
    section: "ERD & Relationships",
    question: "How do you find column names from a client's notes?",
    answer: "Pick out every fact they track by hand (names, phones, dates, prices) and turn each into a clean column name plus an ID."
  },
  {
    id: 71,
    section: "ERD & Relationships",
    question: "Why translate client words instead of copying them?",
    answer: "Clients talk about daily headaches (lost slips, wrong math). You turn those into tables, keys, and rules."
  },
  {
    id: 72,
    section: "ERD & Relationships",
    question: "What words show you need more tables (normalization)?",
    answer: 'Phrases like "multiple items," "repeat visits," or "many treatments" mean you should split data into separate tables.'
  },
  {
    id: 73,
    section: "ERD & Relationships",
    question: "Which part of a system should you build first?",
    answer: "Start with the core record that drives the business (like customers and orders), then add inventory, billing, and staff."
  },
  {
    id: 74,
    section: "ERD & Relationships",
    question: "Vet clinic example: Name the main entities and M:N junction tables.",
    answer: "Entities: Owner, Pet, Veterinarian, Visit, Treatment, Medication. Junction tables: VisitTreatment and VisitMedication."
  },
  {
    id: 75,
    section: "ERD & Relationships",
    question: "In that vet clinic, pick types for global IDs, visit times, X-rays, and lab results.",
    answer: "UUID/GUID for global IDs; TIMESTAMP WITH TIME ZONE for visit times; BLOB/VARBINARY for X-rays; JSON / XML for lab results."
  },
  {
    id: 76,
    section: "ERD & Relationships",
    question: "Why ask business-rule questions before finishing a schema?",
    answer: "Rules change keys and tables—for example, whether retakes are allowed or orders can have many items."
  },
  {
    id: 77,
    section: "SQL",
    question: "Name the 5 SQL categories and an example command for each.",
    answer: "DDL: CREATE / ALTER; DML: INSERT / UPDATE / DELETE; DQL: SELECT; DCL: GRANT / REVOKE; TCL: COMMIT / ROLLBACK."
  },
  {
    id: 78,
    section: "SQL",
    question: "What main question does each SQL category answer?",
    answer: "DDL: How do we build/change structure? DML: How do we change rows? DQL: How do we read data? DCL: Who has access? TCL: How do we control transactions?"
  },
  {
    id: 79,
    section: "SQL",
    question: "What is the basic SELECT pattern?",
    answer: "SELECT Columns FROM Table WHERE Condition;"
  },
  {
    id: 80,
    section: "SQL",
    question: "Why list column names instead of SELECT * in real apps?",
    answer: "It avoids loading extra data and protects your app if columns change later."
  },
  {
    id: 81,
    section: "SQL",
    question: "What does SELECT TOP (n) * FROM Table do?",
    answer: "It returns only the first n rows."
  },
  {
    id: 82,
    section: "SQL",
    question: "How do you join first and last names with an alias?",
    answer: "SELECT CONCAT(FirstName, ' ', LastName) AS MemberName FROM Subscriptions;"
  },
  {
    id: 83,
    section: "SQL",
    question: "Healthcare SQL: On Patients(PatientID, FirstName, LastName, City, VisitFee, Discount, DoctorName), show full name as PatientName.",
    answer: "SELECT CONCAT(FirstName, ' ', LastName) AS PatientName FROM Patients;"
  },
  {
    id: 84,
    section: "SQL",
    question: "Healthcare SQL: Count how many different doctors are in Patients.",
    answer: "SELECT COUNT(DISTINCT DoctorName) AS UniqueDoctors FROM Patients;"
  },
  {
    id: 85,
    section: "SQL",
    question: "Healthcare SQL: Find total paid as TotalPaid using VisitFee - Discount.",
    answer: "SELECT SUM(VisitFee - Discount) AS TotalPaid FROM Patients;"
  },
  {
    id: 86,
    section: "SQL",
    question: "SELECT DISTINCT * vs. SELECT DISTINCT Province?",
    answer: "DISTINCT * removes duplicate full rows; DISTINCT Province lists only unique provinces."
  },
  {
    id: 87,
    section: "SQL",
    question: "How do you get the first 3 unique regions from Invoices?",
    answer: "SELECT DISTINCT TOP (3) Region FROM Invoices;"
  },
  {
    id: 88,
    section: "SQL",
    question: "How do you count unique full customer names in Invoices?",
    answer: "SELECT COUNT(DISTINCT CONCAT(FirstName, ' ', LastName)) AS UniqueCustomers FROM Invoices;"
  },
  {
    id: 89,
    section: "SQL",
    question: "COUNT(*) vs. COUNT(column_name)?",
    answer: "COUNT(*) counts all rows. COUNT(column_name) skips NULL values in that column."
  },
  {
    id: 90,
    section: "SQL",
    question: "In 500 payment rows (60 have TaxAmount = 0, 40 are NULL), what do COUNT(*) and COUNT(TaxAmount) return?",
    answer: "COUNT(*) = 500; COUNT(TaxAmount) = 460 (because 0 is counted, only NULL is skipped)."
  },
  {
    id: 91,
    section: "SQL",
    question: "How does SUM() handle NULL values?",
    answer: "It adds non-NULL numbers and skips NULL values."
  },
  {
    id: 92,
    section: "SQL",
    question: "Why use AS aliases in SQL?",
    answer: "They give clear names to columns or calculations in the output, like AS NetRevenue."
  },
  {
    id: 93,
    section: "SQL",
    question: "What bug happens in SUM(BaseFee + ServiceFee - Discount) if Discount is NULL?",
    answer: "Math with NULL becomes NULL, so SUM() skips those rows and undercounts revenue. Use COALESCE(Discount, 0) or ISNULL(Discount, 0) to fix it."
  },
  {
    id: 94,
    section: "SQL",
    question: "How are DCL and TCL different?",
    answer: "DCL (GRANT, REVOKE) controls who can access data. TCL (COMMIT, ROLLBACK) saves or cancels changes inside a transaction."
  },
  {
    id: 95,
    section: "Data Types",
    question: "What is the difference between CHAR(n) and VARCHAR(n)?",
    answer: "CHAR(n) reserves a fixed number of characters every time, even if the text is shorter (padding unused space). VARCHAR(n) uses only the space needed for the actual text plus a tiny length overhead. Use CHAR(n) for fixed-length codes (like 2-letter country codes), and use VARCHAR(n) for names, emails, or addresses that vary in length."
  },
  {
    id: 96,
    section: "Data Types",
    question: "What are BOOLEAN and BIT data types used for?",
    answer: "They store simple two-state values such as True/False, Yes/No, or On/Off. In SQL Server, BIT is commonly used for these flags (usually 1 or 0, or NULL if unknown)."
  },
  {
    id: 97,
    section: "Data Types",
    question: "What is a BLOB data type, and when should you use it?",
    answer: "A BLOB (Binary Large Object) stores raw binary data—such as images, PDFs, audio, or video files—directly inside a database column. In practice, teams often store files in object storage and keep only the file path or URL in the database to keep tables lighter and faster to back up."
  },
  {
    id: 98,
    section: "Storage & Indexing",
    question: "What is sequential access in file storage?",
    answer: "Sequential access means reading or writing records one after another from the start of a file until you reach the record you want. It works well for batch processing or logs, but it is slow for looking up a single record compared with indexed or direct access."
  },
  {
    id: 99,
    section: "ERD & Relationships",
    question: "How do you read crow's-foot connectors in a 3-table ERD, and how do you spot the middle (child/junction) table?",
    answer: "Read each connector from the table outward to the symbol touching the other table. A single vertical bar ( | ) means one (parent side), while a three-pronged fork ( < or crow's foot) means many (child side). In a 3-table chain—such as PATIENTS — APPOINTMENTS — DOCTORS—the middle table holds the Foreign Keys ([FK]) pointing to both outer parent tables, so the crow's feet point into the middle table from both sides.",
    hasErd: true
  }
];
