using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddMoreInterviewQuestions : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "InterviewQuestions",
                columns: new[] { "Id", "Difficulty", "QuestionText", "TopicId" },
                values: new object[,]
                {
                    { 21, "Hard", "What is the difference between Task, Thread and async/await in C#?", 1 },
                    { 22, "Hard", "Explain garbage collection and generations in .NET.", 1 },
                    { 23, "Hard", "What are delegates and events in C#?", 1 },
                    { 24, "Hard", "What is the difference between IEnumerable and IQueryable?", 1 },
                    { 25, "Hard", "Explain boxing and unboxing in C# with an example.", 1 },
                    { 26, "Hard", "Explain the SOLID principles with practical examples.", 2 },
                    { 27, "Hard", "What is the Liskov Substitution Principle?", 2 },
                    { 28, "Hard", "What is the difference between composition and inheritance?", 2 },
                    { 29, "Hard", "Explain dependency inversion principle with an example.", 2 },
                    { 30, "Hard", "What is runtime polymorphism and how is it achieved?", 2 },
                    { 31, "Hard", "Explain ACID properties in database transactions.", 3 },
                    { 32, "Hard", "What are database transactions and why are they important?", 3 },
                    { 33, "Hard", "What is the difference between clustered and non-clustered indexes?", 3 },
                    { 34, "Hard", "What are database deadlocks and how can they be prevented?", 3 },
                    { 35, "Hard", "Explain different types of database relationships.", 3 },
                    { 36, "Hard", "What is a correlated subquery in SQL?", 4 },
                    { 37, "Hard", "Explain the difference between RANK, DENSE_RANK and ROW_NUMBER.", 4 },
                    { 38, "Hard", "How would you find the second highest salary using SQL?", 4 },
                    { 39, "Hard", "What are Common Table Expressions (CTEs) in SQL?", 4 },
                    { 40, "Hard", "What is a composite index and when should it be used?", 4 },
                    { 41, "Hard", "Explain the ASP.NET Core request pipeline and middleware execution order.", 5 },
                    { 42, "Hard", "What is the difference between AddSingleton, AddScoped and AddTransient?", 5 },
                    { 43, "Hard", "How does JWT authentication work in ASP.NET Core Web API?", 5 },
                    { 44, "Hard", "What is the difference between authentication and authorization?", 5 },
                    { 45, "Hard", "How does Entity Framework Core manage database changes using migrations?", 5 },
                    { 46, "Easy", "What is a variable in C# and how do you declare it?", 1 },
                    { 47, "Easy", "What is the difference between var and dynamic in C#?", 1 },
                    { 48, "Easy", "What is a constructor in C#?", 1 },
                    { 49, "Easy", "What is a class and what is an object?", 2 },
                    { 50, "Easy", "What is inheritance in object-oriented programming?", 2 },
                    { 51, "Easy", "What is abstraction in OOP?", 2 },
                    { 52, "Easy", "What is a database schema?", 3 },
                    { 53, "Easy", "What is a candidate key in DBMS?", 3 },
                    { 54, "Easy", "What is data redundancy?", 3 },
                    { 55, "Easy", "What is the purpose of the SELECT statement in SQL?", 4 },
                    { 56, "Easy", "What is the difference between a primary key and a unique key?", 4 },
                    { 57, "Medium", "What is the difference between ref and out parameters in C#?", 1 },
                    { 58, "Medium", "What are extension methods in C#?", 1 },
                    { 59, "Medium", "What is LINQ and why is it used?", 1 },
                    { 60, "Medium", "What is the difference between an abstract class and an interface in practical use?", 2 },
                    { 61, "Medium", "What is tight coupling and loose coupling?", 2 },
                    { 62, "Medium", "What is the difference between compile-time and runtime polymorphism?", 2 },
                    { 63, "Medium", "What is the difference between 2NF and 3NF?", 3 },
                    { 64, "Medium", "What is a database view and why is it used?", 3 },
                    { 65, "Medium", "What is the difference between a primary key and a foreign key constraint?", 3 },
                    { 66, "Medium", "What is the difference between INNER JOIN and LEFT JOIN?", 4 },
                    { 67, "Medium", "How do aggregate functions work in SQL?", 4 },
                    { 68, "Medium", "What is a subquery in SQL? Give an example.", 4 },
                    { 69, "Medium", "What is the difference between an association, aggregation and composition?", 2 },
                    { 70, "Easy", "What is the purpose of the INSERT statement in SQL?", 4 },
                    { 71, "Easy", "What is the difference between ASP.NET MVC and ASP.NET Core Web API?", 5 },
                    { 72, "Easy", "What is routing in ASP.NET Core?", 5 },
                    { 73, "Medium", "What is the repository pattern and why is it used?", 5 },
                    { 74, "Medium", "What is the difference between IActionResult and ActionResult in Web API?", 5 },
                    { 75, "Medium", "What are DTOs and why should we use them in Web APIs?", 5 },
                    { 76, "Medium", "What is model validation in ASP.NET Core Web API?", 5 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 21);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 22);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 23);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 24);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 25);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 26);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 27);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 28);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 29);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 30);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 31);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 32);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 33);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 34);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 35);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 36);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 37);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 38);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 39);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 40);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 41);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 42);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 43);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 44);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 45);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 46);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 47);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 48);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 49);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 50);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 51);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 52);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 53);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 54);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 55);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 56);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 57);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 58);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 59);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 60);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 61);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 62);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 63);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 64);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 65);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 66);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 67);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 68);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 69);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 70);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 71);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 72);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 73);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 74);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 75);

            migrationBuilder.DeleteData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 76);
        }
    }
}
