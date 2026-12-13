using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CareerPilot.API.Migrations
{
    /// <inheritdoc />
    public partial class AddJobMatchDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "MatchedSkills",
                table: "JobMatches",
                type: "longtext",
                nullable: false);

            migrationBuilder.AddColumn<string>(
                name: "MissingSkills",
                table: "JobMatches",
                type: "longtext",
                nullable: false);

            migrationBuilder.AddColumn<string>(
                name: "Recommendations",
                table: "JobMatches",
                type: "longtext",
                nullable: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "MatchedSkills",
                table: "JobMatches");

            migrationBuilder.DropColumn(
                name: "MissingSkills",
                table: "JobMatches");

            migrationBuilder.DropColumn(
                name: "Recommendations",
                table: "JobMatches");
        }
    }
}
