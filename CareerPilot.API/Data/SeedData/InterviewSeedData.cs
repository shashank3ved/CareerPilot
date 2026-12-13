
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Models;

namespace CareerPilot.API.Data.SeedData;

public static class InterviewSeedData
{
    public static void Seed(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<InterviewTopic>().HasData(
            new InterviewTopic
            {
                Id = 1,
                Name = "C#",
                Description = "Core C# programming concepts."
            },
            new InterviewTopic
            {
                Id = 2,
                Name = "OOP",
                Description = "Object-oriented programming concepts."
            },
            new InterviewTopic
            {
                Id = 3,
                Name = "DBMS",
                Description = "Database management fundamentals."
            },
            new InterviewTopic
            {
                Id = 4,
                Name = "SQL",
                Description = "SQL queries and database operations."
            },
            new InterviewTopic
            {
                Id = 5,
                Name = "ASP.NET Core",
                Description = "ASP.NET Core Web API fundamentals."
            }
        );

        modelBuilder.Entity<InterviewQuestion>().HasData(
            // C#
            new InterviewQuestion { Id = 1, TopicId = 1, QuestionText = "What is the difference between value types and reference types in C#?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 2, TopicId = 1, QuestionText = "What is the difference between an interface and an abstract class?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 3, TopicId = 1, QuestionText = "What is exception handling in C#?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 4, TopicId = 1, QuestionText = "What is the purpose of async and await in C#?", Difficulty = "Medium" },

            // OOP
            new InterviewQuestion { Id = 5, TopicId = 2, QuestionText = "What are the four pillars of OOP?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 6, TopicId = 2, QuestionText = "What is encapsulation and why is it useful?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 7, TopicId = 2, QuestionText = "Explain method overloading and method overriding.", Difficulty = "Medium" },
            new InterviewQuestion { Id = 8, TopicId = 2, QuestionText = "What is polymorphism? Give an example.", Difficulty = "Easy" },

            // DBMS
            new InterviewQuestion { Id = 9, TopicId = 3, QuestionText = "What is the difference between DBMS and RDBMS?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 10, TopicId = 3, QuestionText = "What is database normalization?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 11, TopicId = 3, QuestionText = "What is a primary key and a foreign key?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 12, TopicId = 3, QuestionText = "What is the purpose of database indexing?", Difficulty = "Medium" },

            // SQL
            new InterviewQuestion { Id = 13, TopicId = 4, QuestionText = "What is the difference between WHERE and HAVING?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 14, TopicId = 4, QuestionText = "What are the different types of SQL joins?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 15, TopicId = 4, QuestionText = "What is the difference between DELETE, TRUNCATE and DROP?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 16, TopicId = 4, QuestionText = "What is the difference between UNION and UNION ALL?", Difficulty = "Medium" },

            // ASP.NET Core
            new InterviewQuestion { Id = 17, TopicId = 5, QuestionText = "What is ASP.NET Core Web API?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 18, TopicId = 5, QuestionText = "What is dependency injection in ASP.NET Core?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 19, TopicId = 5, QuestionText = "What is middleware in ASP.NET Core?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 20, TopicId = 5, QuestionText = "What is the role of Entity Framework Core?", Difficulty = "Easy" },

            // C# - Hard
            new InterviewQuestion { Id = 21, TopicId = 1, QuestionText = "What is the difference between Task, Thread and async/await in C#?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 22, TopicId = 1, QuestionText = "Explain garbage collection and generations in .NET.", Difficulty = "Hard" },
            new InterviewQuestion { Id = 23, TopicId = 1, QuestionText = "What are delegates and events in C#?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 24, TopicId = 1, QuestionText = "What is the difference between IEnumerable and IQueryable?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 25, TopicId = 1, QuestionText = "Explain boxing and unboxing in C# with an example.", Difficulty = "Hard" },

            // OOP - Hard
            new InterviewQuestion { Id = 26, TopicId = 2, QuestionText = "Explain the SOLID principles with practical examples.", Difficulty = "Hard" },
            new InterviewQuestion { Id = 27, TopicId = 2, QuestionText = "What is the Liskov Substitution Principle?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 28, TopicId = 2, QuestionText = "What is the difference between composition and inheritance?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 29, TopicId = 2, QuestionText = "Explain dependency inversion principle with an example.", Difficulty = "Hard" },
            new InterviewQuestion { Id = 30, TopicId = 2, QuestionText = "What is runtime polymorphism and how is it achieved?", Difficulty = "Hard" },

            // DBMS - Hard
            new InterviewQuestion { Id = 31, TopicId = 3, QuestionText = "Explain ACID properties in database transactions.", Difficulty = "Hard" },
            new InterviewQuestion { Id = 32, TopicId = 3, QuestionText = "What are database transactions and why are they important?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 33, TopicId = 3, QuestionText = "What is the difference between clustered and non-clustered indexes?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 34, TopicId = 3, QuestionText = "What are database deadlocks and how can they be prevented?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 35, TopicId = 3, QuestionText = "Explain different types of database relationships.", Difficulty = "Hard" },

            // SQL - Hard
            new InterviewQuestion { Id = 36, TopicId = 4, QuestionText = "What is a correlated subquery in SQL?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 37, TopicId = 4, QuestionText = "Explain the difference between RANK, DENSE_RANK and ROW_NUMBER.", Difficulty = "Hard" },
            new InterviewQuestion { Id = 38, TopicId = 4, QuestionText = "How would you find the second highest salary using SQL?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 39, TopicId = 4, QuestionText = "What are Common Table Expressions (CTEs) in SQL?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 40, TopicId = 4, QuestionText = "What is a composite index and when should it be used?", Difficulty = "Hard" },

            // ASP.NET Core - Hard
            new InterviewQuestion { Id = 41, TopicId = 5, QuestionText = "Explain the ASP.NET Core request pipeline and middleware execution order.", Difficulty = "Hard" },
            new InterviewQuestion { Id = 42, TopicId = 5, QuestionText = "What is the difference between AddSingleton, AddScoped and AddTransient?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 43, TopicId = 5, QuestionText = "How does JWT authentication work in ASP.NET Core Web API?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 44, TopicId = 5, QuestionText = "What is the difference between authentication and authorization?", Difficulty = "Hard" },
            new InterviewQuestion { Id = 45, TopicId = 5, QuestionText = "How does Entity Framework Core manage database changes using migrations?", Difficulty = "Hard" },

            // C# - Easy
            new InterviewQuestion { Id = 46, TopicId = 1, QuestionText = "What is a variable in C# and how do you declare it?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 47, TopicId = 1, QuestionText = "What is the difference between var and dynamic in C#?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 48, TopicId = 1, QuestionText = "What is a constructor in C#?", Difficulty = "Easy" },

            // OOP - Easy
            new InterviewQuestion { Id = 49, TopicId = 2, QuestionText = "What is a class and what is an object?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 50, TopicId = 2, QuestionText = "What is inheritance in object-oriented programming?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 51, TopicId = 2, QuestionText = "What is abstraction in OOP?", Difficulty = "Easy" },

            // DBMS - Easy
            new InterviewQuestion { Id = 52, TopicId = 3, QuestionText = "What is a database schema?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 53, TopicId = 3, QuestionText = "What is a candidate key in DBMS?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 54, TopicId = 3, QuestionText = "What is data redundancy?", Difficulty = "Easy" },

            // SQL - Easy
            new InterviewQuestion { Id = 55, TopicId = 4, QuestionText = "What is the purpose of the SELECT statement in SQL?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 56, TopicId = 4, QuestionText = "What is the difference between a primary key and a unique key?", Difficulty = "Easy" },

            // C# - Medium
            new InterviewQuestion { Id = 57, TopicId = 1, QuestionText = "What is the difference between ref and out parameters in C#?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 58, TopicId = 1, QuestionText = "What are extension methods in C#?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 59, TopicId = 1, QuestionText = "What is LINQ and why is it used?", Difficulty = "Medium" },

            // OOP - Medium
            new InterviewQuestion { Id = 60, TopicId = 2, QuestionText = "What is the difference between an abstract class and an interface in practical use?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 61, TopicId = 2, QuestionText = "What is tight coupling and loose coupling?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 62, TopicId = 2, QuestionText = "What is the difference between compile-time and runtime polymorphism?", Difficulty = "Medium" },

            // DBMS - Medium
            new InterviewQuestion { Id = 63, TopicId = 3, QuestionText = "What is the difference between 2NF and 3NF?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 64, TopicId = 3, QuestionText = "What is a database view and why is it used?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 65, TopicId = 3, QuestionText = "What is the difference between a primary key and a foreign key constraint?", Difficulty = "Medium" },

            // SQL - Medium
            new InterviewQuestion { Id = 66, TopicId = 4, QuestionText = "What is the difference between INNER JOIN and LEFT JOIN?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 67, TopicId = 4, QuestionText = "How do aggregate functions work in SQL?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 68, TopicId = 4, QuestionText = "What is a subquery in SQL? Give an example.", Difficulty = "Medium" },

            // OOP - Medium
            new InterviewQuestion { Id = 69, TopicId = 2, QuestionText = "What is the difference between an association, aggregation and composition?", Difficulty = "Medium" },

            // SQL - Easy
            new InterviewQuestion { Id = 70, TopicId = 4, QuestionText = "What is the purpose of the INSERT statement in SQL?", Difficulty = "Easy" },

            // ASP.NET Core - Easy
            new InterviewQuestion { Id = 71, TopicId = 5, QuestionText = "What is the difference between ASP.NET MVC and ASP.NET Core Web API?", Difficulty = "Easy" },
            new InterviewQuestion { Id = 72, TopicId = 5, QuestionText = "What is routing in ASP.NET Core?", Difficulty = "Easy" },

            // ASP.NET Core - Medium
            new InterviewQuestion { Id = 73, TopicId = 5, QuestionText = "What is the repository pattern and why is it used?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 74, TopicId = 5, QuestionText = "What is the difference between IActionResult and ActionResult in Web API?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 75, TopicId = 5, QuestionText = "What are DTOs and why should we use them in Web APIs?", Difficulty = "Medium" },
            new InterviewQuestion { Id = 76, TopicId = 5, QuestionText = "What is model validation in ASP.NET Core Web API?", Difficulty = "Medium" }
        );
    }
}
