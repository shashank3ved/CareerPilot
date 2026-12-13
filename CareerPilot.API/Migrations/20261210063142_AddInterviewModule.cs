using System;
using Microsoft.EntityFrameworkCore.Migrations;
using MySql.EntityFrameworkCore.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddInterviewModule : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "InterviewTopics",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySQL:ValueGenerationStrategy", MySQLValueGenerationStrategy.IdentityColumn),
                    Name = table.Column<string>(type: "varchar(100)", maxLength: 100, nullable: false),
                    Description = table.Column<string>(type: "varchar(500)", maxLength: 500, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InterviewTopics", x => x.Id);
                })
                .Annotation("MySQL:Charset", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "InterviewQuestions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySQL:ValueGenerationStrategy", MySQLValueGenerationStrategy.IdentityColumn),
                    TopicId = table.Column<int>(type: "int", nullable: false),
                    QuestionText = table.Column<string>(type: "varchar(1000)", maxLength: 1000, nullable: false),
                    Difficulty = table.Column<string>(type: "varchar(30)", maxLength: 30, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InterviewQuestions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_InterviewQuestions_InterviewTopics_TopicId",
                        column: x => x.TopicId,
                        principalTable: "InterviewTopics",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySQL:Charset", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "InterviewSessions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySQL:ValueGenerationStrategy", MySQLValueGenerationStrategy.IdentityColumn),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    TopicId = table.Column<int>(type: "int", nullable: false),
                    Difficulty = table.Column<string>(type: "varchar(30)", maxLength: 30, nullable: false),
                    StartedAt = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                    CompletedAt = table.Column<DateTime>(type: "datetime(6)", nullable: true),
                    Score = table.Column<double>(type: "double", nullable: true),
                    Feedback = table.Column<string>(type: "varchar(2000)", maxLength: 2000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InterviewSessions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_InterviewSessions_AppUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AppUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_InterviewSessions_InterviewTopics_TopicId",
                        column: x => x.TopicId,
                        principalTable: "InterviewTopics",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                })
                .Annotation("MySQL:Charset", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "InterviewAnswers",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySQL:ValueGenerationStrategy", MySQLValueGenerationStrategy.IdentityColumn),
                    SessionId = table.Column<int>(type: "int", nullable: false),
                    QuestionId = table.Column<int>(type: "int", nullable: false),
                    AnswerText = table.Column<string>(type: "varchar(5000)", maxLength: 5000, nullable: false),
                    SubmittedAt = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                    Score = table.Column<int>(type: "int", nullable: true),
                    Feedback = table.Column<string>(type: "varchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InterviewAnswers", x => x.Id);
                    table.ForeignKey(
                        name: "FK_InterviewAnswers_InterviewQuestions_QuestionId",
                        column: x => x.QuestionId,
                        principalTable: "InterviewQuestions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_InterviewAnswers_InterviewSessions_SessionId",
                        column: x => x.SessionId,
                        principalTable: "InterviewSessions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySQL:Charset", "utf8mb4");

            migrationBuilder.InsertData(
                table: "InterviewTopics",
                columns: new[] { "Id", "Description", "Name" },
                values: new object[,]
                {
                    { 1, "Core C# programming concepts.", "C#" },
                    { 2, "Object-oriented programming concepts.", "OOP" },
                    { 3, "Database management fundamentals.", "DBMS" },
                    { 4, "SQL queries and database operations.", "SQL" },
                    { 5, "ASP.NET Core Web API fundamentals.", "ASP.NET Core" }
                });

            migrationBuilder.InsertData(
                table: "InterviewQuestions",
                columns: new[] { "Id", "Difficulty", "QuestionText", "TopicId" },
                values: new object[,]
                {
                    { 1, "Beginner", "What is the difference between value types and reference types in C#?", 1 },
                    { 2, "Intermediate", "What is the difference between an interface and an abstract class?", 1 },
                    { 3, "Beginner", "What is exception handling in C#?", 1 },
                    { 4, "Intermediate", "What is the purpose of async and await in C#?", 1 },
                    { 5, "Beginner", "What are the four pillars of OOP?", 2 },
                    { 6, "Beginner", "What is encapsulation and why is it useful?", 2 },
                    { 7, "Intermediate", "Explain method overloading and method overriding.", 2 },
                    { 8, "Beginner", "What is polymorphism? Give an example.", 2 },
                    { 9, "Beginner", "What is the difference between DBMS and RDBMS?", 3 },
                    { 10, "Intermediate", "What is database normalization?", 3 },
                    { 11, "Beginner", "What is a primary key and a foreign key?", 3 },
                    { 12, "Intermediate", "What is the purpose of database indexing?", 3 },
                    { 13, "Beginner", "What is the difference between WHERE and HAVING?", 4 },
                    { 14, "Beginner", "What are the different types of SQL joins?", 4 },
                    { 15, "Intermediate", "What is the difference between DELETE, TRUNCATE and DROP?", 4 },
                    { 16, "Intermediate", "What is the difference between UNION and UNION ALL?", 4 },
                    { 17, "Beginner", "What is ASP.NET Core Web API?", 5 },
                    { 18, "Beginner", "What is dependency injection in ASP.NET Core?", 5 },
                    { 19, "Intermediate", "What is middleware in ASP.NET Core?", 5 },
                    { 20, "Beginner", "What is the role of Entity Framework Core?", 5 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_InterviewAnswers_QuestionId",
                table: "InterviewAnswers",
                column: "QuestionId");

            migrationBuilder.CreateIndex(
                name: "IX_InterviewAnswers_SessionId",
                table: "InterviewAnswers",
                column: "SessionId");

            migrationBuilder.CreateIndex(
                name: "IX_InterviewQuestions_TopicId",
                table: "InterviewQuestions",
                column: "TopicId");

            migrationBuilder.CreateIndex(
                name: "IX_InterviewSessions_TopicId",
                table: "InterviewSessions",
                column: "TopicId");

            migrationBuilder.CreateIndex(
                name: "IX_InterviewSessions_UserId",
                table: "InterviewSessions",
                column: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "InterviewAnswers");

            migrationBuilder.DropTable(
                name: "InterviewQuestions");

            migrationBuilder.DropTable(
                name: "InterviewSessions");

            migrationBuilder.DropTable(
                name: "InterviewTopics");
        }
    }
}
