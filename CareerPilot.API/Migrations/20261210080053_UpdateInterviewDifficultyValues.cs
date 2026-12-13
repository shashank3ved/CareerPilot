using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class UpdateInterviewDifficultyValues : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "AnswerText",
                table: "InterviewAnswers",
                type: "varchar(2000)",
                maxLength: 2000,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "varchar(5000)",
                oldMaxLength: 5000);

            migrationBuilder.AddColumn<bool>(
                name: "IsSkipped",
                table: "InterviewAnswers",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 1,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 2,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 3,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 4,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 5,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 6,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 7,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 8,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 9,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 10,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 11,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 12,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 13,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 14,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 15,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 16,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 17,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 18,
                column: "Difficulty",
                value: "Easy");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 19,
                column: "Difficulty",
                value: "Medium");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 20,
                column: "Difficulty",
                value: "Easy");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsSkipped",
                table: "InterviewAnswers");

            migrationBuilder.AlterColumn<string>(
                name: "AnswerText",
                table: "InterviewAnswers",
                type: "varchar(5000)",
                maxLength: 5000,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "varchar(2000)",
                oldMaxLength: 2000);

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 1,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 2,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 3,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 4,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 5,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 6,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 7,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 8,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 9,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 10,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 11,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 12,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 13,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 14,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 15,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 16,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 17,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 18,
                column: "Difficulty",
                value: "Beginner");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 19,
                column: "Difficulty",
                value: "Intermediate");

            migrationBuilder.UpdateData(
                table: "InterviewQuestions",
                keyColumn: "Id",
                keyValue: 20,
                column: "Difficulty",
                value: "Beginner");
        }
    }
}
