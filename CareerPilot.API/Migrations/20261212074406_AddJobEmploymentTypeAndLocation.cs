using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddJobEmploymentTypeAndLocation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "EmploymentType",
                table: "Jobs",
                type: "varchar(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Location",
                table: "Jobs",
                type: "varchar(150)",
                maxLength: 150,
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "Description", "EmploymentType", "Location" },
                values: new object[] { new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Develop applications using C#, ASP.NET Core, EF Core and SQL.", "Full-Time", "Noida, Uttar Pradesh" });

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "EmploymentType", "Location" },
                values: new object[] { new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Full-Time", "Bengaluru, Karnataka" });

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "EmploymentType", "Location" },
                values: new object[] { new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Full-Time", "Pune, Maharashtra" });

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "CreatedAt", "EmploymentType", "Location" },
                values: new object[] { new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Internship", "Lucknow, Uttar Pradesh" });

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "CreatedAt", "Description", "EmploymentType", "Location" },
                values: new object[] { new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Develop frontend and backend applications using Angular and REST APIs.", "Full-Time", "Hyderabad, Telangana" });

            migrationBuilder.InsertData(
                table: "Jobs",
                columns: new[] { "Id", "CompanyName", "CreatedAt", "Description", "EmploymentType", "Location", "Title" },
                values: new object[,]
                {
                    { 6, "CloudNova", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Develop REST APIs using ASP.NET Core, C# and Entity Framework Core.", "Full-Time", "Remote", "ASP.NET Core Developer" },
                    { 7, "ByteCraft", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Assist in developing backend services using C#, SQL and REST APIs.", "Internship", "Noida, Uttar Pradesh", "Backend Developer Intern" },
                    { 8, "PixelWorks", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Create interactive web interfaces using Angular, TypeScript and CSS.", "Contract", "Delhi, India", "Angular Developer" },
                    { 9, "NextGen Systems", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Develop software applications using OOP, Java and database technologies.", "Full-Time", "Bengaluru, Karnataka", "Software Engineer" },
                    { 10, "DataBridge", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Write SQL queries, manage relational databases and optimize database operations.", "Part-Time", "Lucknow, Uttar Pradesh", "SQL Developer" },
                    { 11, "DevSphere", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Work on C# programming, OOP concepts and ASP.NET Core applications.", "Internship", "Pune, Maharashtra", "C# Developer Intern" },
                    { 12, "AppForge", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Design and develop RESTful APIs using .NET and SQL databases.", "Contract", "Remote", "API Developer" },
                    { 13, "LogicTree", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Implement backend features using Java, collections and SQL.", "Full-Time", "Hyderabad, Telangana", "Junior Java Developer" },
                    { 14, "CreativeByte", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Build web pages using HTML, CSS, JavaScript and Angular.", "Internship", "Delhi, India", "Web Developer Intern" },
                    { 15, "AIWorks", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Build backend services and database integrations using Python and SQL.", "Full-Time", "Remote", "Python Backend Developer" },
                    { 16, "QueryLabs", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Design database structures and write optimized SQL queries.", "Contract", "Noida, Uttar Pradesh", "Database Developer" },
                    { 17, "SoftEdge", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Develop and maintain applications using C#, ASP.NET Core and EF Core.", "Full-Time", "Lucknow, Uttar Pradesh", "Junior .NET Developer" },
                    { 18, "TechOrbit", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Learn and implement Java, OOP and database programming.", "Internship", "Bengaluru, Karnataka", "Java Developer Intern" },
                    { 19, "CodeMatrix", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Work on software development using C#, SQL and REST APIs.", "Part-Time", "Pune, Maharashtra", "Software Developer" },
                    { 20, "BuildStack", new DateTime(2026, 12, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Assist with frontend and backend development using Angular and APIs.", "Internship", "Remote", "Full Stack Developer Intern" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DropColumn(
                name: "EmploymentType",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "Location",
                table: "Jobs");

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "Description" },
                values: new object[] { new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Develop and maintain applications using C#, ASP.NET Core and SQL." });

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 3,
                column: "CreatedAt",
                value: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 4,
                column: "CreatedAt",
                value: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.UpdateData(
                table: "Jobs",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "CreatedAt", "Description" },
                values: new object[] { new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Work on frontend and backend applications using JavaScript, Angular and REST APIs." });
        }
    }
}
