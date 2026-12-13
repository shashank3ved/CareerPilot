using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddSelectedQuestionIdsToInterviewSession : Migration
    {
        /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "SelectedQuestionIds",
            table: "InterviewSessions",
            type: "longtext",
            nullable: true);

        migrationBuilder.Sql(
            "UPDATE InterviewSessions SET SelectedQuestionIds = '[]' WHERE SelectedQuestionIds IS NULL;");

        migrationBuilder.AlterColumn<string>(
            name: "SelectedQuestionIds",
            table: "InterviewSessions",
            type: "longtext",
            nullable: false,
            oldClrType: typeof(string),
            oldType: "longtext",
            oldNullable: true);
    }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "SelectedQuestionIds",
                table: "InterviewSessions");
        }
    }
}
