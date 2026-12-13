using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddInterviewEvaluationDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImprovementAreas",
                table: "InterviewSessions",
                type: "longtext",
                nullable: false);

            migrationBuilder.AddColumn<string>(
                name: "Strengths",
                table: "InterviewSessions",
                type: "longtext",
                nullable: false);

            migrationBuilder.AddColumn<string>(
                name: "SuggestedAnswer",
                table: "InterviewAnswers",
                type: "varchar(2000)",
                maxLength: 2000,
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImprovementAreas",
                table: "InterviewSessions");

            migrationBuilder.DropColumn(
                name: "Strengths",
                table: "InterviewSessions");

            migrationBuilder.DropColumn(
                name: "SuggestedAnswer",
                table: "InterviewAnswers");
        }
    }
}
