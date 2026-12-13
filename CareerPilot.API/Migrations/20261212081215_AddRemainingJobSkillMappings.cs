using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddRemainingJobSkillMappings : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "JobSkills",
                columns: new[] { "JobId", "SkillId" },
                values: new object[,]
                {
                    { 6, 1 },
                    { 6, 7 },
                    { 6, 15 },
                    { 7, 1 },
                    { 7, 5 },
                    { 7, 14 },
                    { 8, 4 },
                    { 8, 8 },
                    { 8, 10 },
                    { 9, 2 },
                    { 9, 5 },
                    { 9, 13 },
                    { 10, 5 },
                    { 10, 6 },
                    { 11, 1 },
                    { 11, 7 },
                    { 11, 13 },
                    { 12, 1 },
                    { 12, 7 },
                    { 12, 14 },
                    { 13, 2 },
                    { 13, 5 },
                    { 13, 13 },
                    { 14, 4 },
                    { 14, 8 },
                    { 14, 9 },
                    { 14, 10 },
                    { 15, 3 },
                    { 15, 5 },
                    { 15, 14 },
                    { 16, 5 },
                    { 16, 6 },
                    { 17, 1 },
                    { 17, 7 },
                    { 17, 15 },
                    { 18, 2 },
                    { 18, 5 },
                    { 18, 13 },
                    { 19, 2 },
                    { 19, 5 },
                    { 19, 13 },
                    { 20, 4 },
                    { 20, 8 },
                    { 20, 14 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 6, 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 6, 7 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 6, 15 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 7, 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 7, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 7, 14 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 8, 4 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 8, 8 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 8, 10 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 9, 2 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 9, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 9, 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 10, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 10, 6 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 11, 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 11, 7 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 11, 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 12, 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 12, 7 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 12, 14 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 13, 2 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 13, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 13, 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 14, 4 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 14, 8 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 14, 9 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 14, 10 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 15, 3 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 15, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 15, 14 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 16, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 16, 6 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 17, 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 17, 7 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 17, 15 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 18, 2 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 18, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 18, 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 19, 2 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 19, 5 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 19, 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 20, 4 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 20, 8 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobId", "SkillId" },
                keyValues: new object[] { 20, 14 });
        }
    }
}
